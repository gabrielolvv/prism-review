import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "secret" | "duration";
type Found = { line: number; kind: Kind };

const sourceFile = /\.(?:ya?ml|json|tf|tf\.json|tpl|j2|jsonnet|libsonnet|[cm]?[jt]s|py|go|java|cs|sh|bash)$/i;
const yamlFile = /\.(?:ya?ml|tpl|j2)$/i;
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|kind|minikube|local|dev|__tests__|spec|mocks?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
// Scanners and their checks, which name the type to find it, and capture-the-flag and benchmark labs.
const scannerOrLab = /(?:^|\/)(?:checks?|detectors?|scanners?|benchmarks?)\/|ctf(?:[\/_.-]|$)/i;
const commentLine = /^\s*(?:#|\/\/|\*|\/\*)/;

// A Secret of the legacy token type, which Kubernetes fills with a token that never expires: in
// manifests, Terraform, `kubectl create secret --type`, and client libraries.
const tokenSecret = [
  // `type: "..."`, `type = "..."`, and `"type": "..."` with a quoted value, in code, JSON, and Terraform.
  /\btype["']?\s*[:=]\s*["'`]kubernetes\.io\/service-account-token["'`]/,
  /\[\s*["']type["']\s*\]\s*=\s*["']kubernetes\.io\/service-account-token["']/,
  // `type: ...` as a YAML key, also inside a string or an `echo` that writes a manifest.
  /^\s*(?:-\s*)?(?:echo\s+)?["'`]?type:\s*kubernetes\.io\/service-account-token\b/,
  /--type[=\s]+["']?kubernetes\.io\/service-account-token\b/,
  /\bType\s*:\s*(?:\w+\.)?SecretTypeServiceAccountToken\b/,
  /\bwithType\s*\(\s*["']kubernetes\.io\/service-account-token["']/
];
// Lines that look Secrets of that type up rather than create one, and listings of existing Secrets,
// such as mock data for a dashboard.
const lookup =
  /field[-_]?selector|[!=]==?\s*["']?(?:\w+\.)?(?:kubernetes\.io\/service-account-token|SecretTypeServiceAccountToken)|\b(?:dataCount|data_count|age|keys|status|creationTimestamp|createdAt)["']?\s*:|\bmock\b/i;
// `kubectl create token` with a `--duration`, such as `8760h`.
const createToken = /\bkubectl\b[^\n]*\bcreate\s+token\b/;
const durationFlag = /--duration[=\s]+["']?([0-9hms.]+)/;
const oneWeek = 7 * 24 * 60 * 60;

// The seconds in a Go duration such as `8760h` or `720h0m0s`.
function seconds(duration: string): number {
  const units: Record<string, number> = { h: 3600, m: 60, s: 1, ms: 0.001 };
  let total = 0;
  for (const [, amount, unit] of duration.matchAll(/(\d+(?:\.\d+)?)(ms|h|m|s)/g)) {
    total += Number(amount) * (units[unit ?? "s"] ?? 0);
  }
  return total;
}

function documents(lines: PatchLine[]): PatchLine[][] {
  const result: PatchLine[][] = [[]];
  for (const line of lines) {
    if (/^---\s*$/.test(line.content)) {
      result.push([]);
      continue;
    }
    result.at(-1)?.push(line);
  }
  return result.filter((document) => document.length > 0);
}

function tokens(path: string, lines: PatchLine[]): Found[] {
  // In manifests, only Secrets: policies such as Kyverno's that match this type name it too.
  const groups = yamlFile.test(path) ? documents(lines) : [lines];
  return groups.flatMap((group) => {
    // Any `kind:`, also in an OpenShift template's objects or a manifest in a script.
    const kinds = group.map(({ content }) => /^\s*(?:-\s*)?kind:\s*["']?(\w+)/.exec(content)?.[1]).filter((name) => name !== undefined);
    if (yamlFile.test(path) && kinds.length > 0 && !kinds.includes("Secret")) {
      return [];
    }
    const found: Found[] = [];
    for (const { line, content, added } of group) {
      if (!added || commentLine.test(content)) {
        continue;
      }
      if (tokenSecret.some((pattern) => pattern.test(content)) && !lookup.test(content)) {
        found.push({ line, kind: "secret" });
      } else if (createToken.test(content)) {
        const duration = durationFlag.exec(content)?.[1];
        if (duration !== undefined && seconds(duration) > oneWeek) {
          found.push({ line, kind: "duration" });
        }
      }
    }
    return found;
  });
}

// A binding of a service account to `cluster-admin` in the same file.
const clusterAdminBinding = /ClusterRoleBinding|cluster_role_binding|clusterrolebinding/i;
const clusterAdmin = /\bname["']?\s*[:=]\s*["']?cluster-admin["']?|--clusterrole[=\s]+["']?cluster-admin\b/;

const phrases: Record<Kind, string> = {
  secret: "a Secret of type `kubernetes.io/service-account-token`, which Kubernetes fills with a service account token that never expires",
  duration: "a service account token with `kubectl create token` that lasts more than a week"
};

export const longLivedServiceAccountTokenRule: Rule = {
  id: "long-lived-service-account-token",
  description:
    "Warns about Kubernetes service account tokens that do not expire or last more than a week: Secrets of type `kubernetes.io/service-account-token`, in manifests, Terraform, scripts, and client code, and `kubectl create token` with a long `--duration`.",
  run({ files, config }) {
    if (!config.rules.longLivedServiceAccountToken.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !sourceFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        scannerOrLab.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const found = tokens(file.path, lines);
      if (found.length === 0) {
        return [];
      }

      const text = lines.map(({ content }) => content).join("\n");
      const admin = clusterAdminBinding.test(text) && clusterAdmin.test(text);
      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text: where, plural } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      return [
        {
          ruleId: "long-lived-service-account-token",
          title: "Long-lived Kubernetes service account token",
          severity: admin ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${where} ${plural ? "create" : "creates"} ${listOf(kinds.map((kind) => phrases[kind]))}. Anyone who can read Secrets in the namespace, or finds a copy in a CI setting, kubeconfig, or log, can act as the service account until someone deletes the Secret or the token runs out${admin ? ". This file also binds a service account to `cluster-admin`, so the token may control the whole cluster" : ""}.`,
          recommendation:
            "Use short-lived tokens from the TokenRequest API instead: the projected token Kubernetes mounts in pods, `kubectl create token` with a `--duration` of hours, and workload identity federation for CI systems and tools outside the cluster. If a long-lived token cannot be avoided, give its service account only the roles it needs, never `cluster-admin`, and delete the Secret to revoke it."
        }
      ];
    });
  }
};
