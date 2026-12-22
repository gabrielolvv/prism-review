import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Found = { line: number; namespace?: string; clusterDefault?: boolean };

const sourceFile = /\.(?:ya?ml|json|tf|tf\.json|tpl|j2|sh|bash|[cm]?[jt]s|py|go)$/i;
const yamlFile = /\.(?:ya?ml|tpl|j2)$/i;
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|kind|minikube|local|dev|devcontainer)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|\/\/|\*)/;

// Pod Security Admission's `enforce` label set to `privileged`, which lets any pod in the namespace
// run privileged, share the node's namespaces, and mount its folders.
const yamlLabel = /^\s*(?:-\s*)?["']?pod-security\.kubernetes\.io\/enforce["']?\s*:\s*["']?privileged["']?\s*(?:#.*)?$/;
const quotedLabel = /["']pod-security\.kubernetes\.io\/enforce["']\s*[:=]\s*["']privileged["']/;
const kubectlLabel = /\b(?:kubectl|oc)\b[^\n]{0,200}?\blabel\s+(?:--overwrite\s+)?(?:ns|namespaces?)\s+([\w.${}-]+)[^\n]{0,300}?\bpod-security\.kubernetes\.io\/enforce=privileged\b/;
const anyKubectlLabel = /\bpod-security\.kubernetes\.io\/enforce=privileged\b/;
// Namespaces for node agents that need the `privileged` level, by their name, templated or not, or the
// path of the file: networking, load balancers, storage drivers and backups, monitoring and security
// agents, virtualization, hardware operators, service meshes, ingress controllers, and the network
// functions of 5G cores.
const nodeAgent =
  /(?:^|[\/_.\s{-])(?:kube-system|kube-flannel|flannel|calico|tigera|cilium|multus|whereabouts|metal-?lb|kube-vip|frr|longhorn|rook|ceph|openebs|csi|democratic|nfs|smb|iscsi|piraeus|topolvm|local-path|storage|velero|monitoring|observability|prometheus|node-exporter|loki|promtail|alloy|vector|fluent\w*|otel|opentelemetry|grafana|netdata|cadvisor|datadog|newrelic|dynatrace|sysdig|falco|crowdsec|trivy|tetragon|tracee|kubescape|wazuh|kubevirt|cdi|gpu|nvidia|intel|amd|node-feature|nfd|sriov|ptp|bpfman|istio|linkerd|ingress\w*|system-upgrade|kured|tailscale|cloud-controller|ccm|parca|spegel|telemetry|log-?agent|virtualization|volsync|backups?|free5gc|oai|sdcore|upf|network-function\w*|[\w-]+-system|[\w-]+-operator)(?:[\/_.\s}-]|[A-Z]|$)/i;

// The cluster-wide default in an `AdmissionConfiguration` for the PodSecurity plugin.
const defaultEnforce = /^\s*enforce\s*:\s*["']?privileged["']?\s*(?:#.*)?$/;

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

function yamlFindings(lines: PatchLine[]): Found[] {
  return documents(lines).flatMap((document) => {
    const text = document.map(({ content }) => content).join("\n");
    const kinds = document.map(({ content }) => /^\s*(?:-\s*)?kind:\s*["']?(\w+)/.exec(content)?.[1]).filter((kind) => kind !== undefined);
    const found: Found[] = [];
    if (/\bPodSecurityConfiguration\b/.test(text)) {
      for (const { line, content, added } of document) {
        if (added && defaultEnforce.test(content)) {
          found.push({ line, clusterDefault: true });
        }
      }
      return found;
    }
    // Labels on a Namespace, on the namespaces Argo CD creates for an Application, or in a file with
    // no kind, such as Helm values or a Kustomize label.
    const argoNamespace = kinds.some((kind) => kind === "Application" || kind === "ApplicationSet") && /\bmanagedNamespaceMetadata\s*:/.test(text);
    if (kinds.length > 0 && !kinds.includes("Namespace") && !argoNamespace) {
      return [];
    }
    // Flux's `name: _` and kpt's placeholder `name: example` stand for a name set elsewhere.
    const shown = /^ {2}name:\s*["']?([^"'#\n]+?)["']?\s*(?:#.*)?$/m.exec(text)?.[1];
    const namespace = shown === "_" || shown === "example" ? undefined : shown;
    for (const { line, content, added } of document) {
      if (added && !commentLine.test(content) && (yamlLabel.test(content) || quotedLabel.test(content))) {
        found.push({ line, namespace });
      }
    }
    return found;
  });
}

// A namespace name a few lines above the label, as in Terraform's `metadata { name = "..." }`.
const nearbyName = /\b(?:name|namespace|namespaceName|ns|ns_name)["']?\s*[:=]\s*["']([\w.-]+)["']/;
// A comment just above the label that says why the namespace needs it, such as a node agent's host
// mounts.
const justification = /^\s*(?:#|\/\/).*(?:hostPath|host path|node[- ]agent|DaemonSet|needs? privileged|requires? privileged|privileged pods)/i;

function otherFindings(lines: PatchLine[]): Found[] {
  const found: Found[] = [];
  lines.forEach(({ line, content, added }, index) => {
    if (!added || commentLine.test(content)) {
      return;
    }
    const kubectl = kubectlLabel.exec(content);
    if (kubectl !== null) {
      found.push({ line, namespace: kubectl[1] });
    } else if (quotedLabel.test(content) || anyKubectlLabel.test(content)) {
      const name = [...lines.slice(Math.max(0, index - 8), index + 1)].reverse().map(({ content: text }) => nearbyName.exec(text)?.[1]).find((value) => value !== undefined);
      found.push({ line, namespace: name });
    }
  });
  return found;
}

export const privilegedPodSecurityRule: Rule = {
  id: "privileged-pod-security",
  description:
    "Warns about Kubernetes namespaces labeled `pod-security.kubernetes.io/enforce: privileged`, and PodSecurity admission defaults of `privileged`, which let pods there run privileged, share the node's namespaces, and mount its folders.",
  run({ files, config }) {
    if (!config.rules.privilegedPodSecurity.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !sourceFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      // Manifests by document, and `kubectl label` commands in scripts and CI steps everywhere.
      // In YAML, labels count only on Namespaces, so other lines count only as `kubectl label` commands.
      const all = yamlFile.test(file.path)
        ? [...yamlFindings(lines), ...otherFindings(lines).filter(({ line, namespace }) => namespace !== undefined && kubectlLabel.test(lines.find((entry) => entry.line === line)?.content ?? ""))]
        : otherFindings(lines);
      // Node agents' namespaces, named or, without a usable name, found by the file's path.
      const found = all.filter(
        ({ line, namespace, clusterDefault }) =>
          clusterDefault === true ||
          (!nodeAgent.test(`${namespace ?? ""} ${file.path}`) &&
            !lines.some((entry) => entry.line < line && entry.line >= line - 4 && justification.test(entry.content)))
      );
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const clusterDefault = found.some((entry) => entry.clusterDefault === true);
      const namespaces = [...new Set(found.map((entry) => entry.namespace).filter((name): name is string => name !== undefined && !/[{$]/.test(name)))];
      const target = clusterDefault
        ? "`privileged` as the cluster's default Pod Security level"
        : `Pod Security to \`privileged\` for ${namespaces.length === 1 ? `the \`${namespaces[0]}\` namespace` : namespaces.length > 1 ? `the ${listOf(namespaces.map((name) => `\`${name}\``))} namespaces` : "a namespace"}`;
      return [
        {
          ruleId: "privileged-pod-security",
          title: "Pod Security turned off for a namespace",
          severity: "warning" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "set" : "sets"} ${target}. Any pod there can then run privileged, share the node's network and processes, and mount its folders, so whoever can deploy to it, or takes over one of its pods, can take over the node and the credentials on it.`,
          recommendation:
            "Enforce `baseline` or `restricted` on application namespaces, and keep `privileged` for the few namespaces whose node agents need it, such as CNI, storage, and monitoring daemons, with only those workloads in them. Use the `warn` and `audit` labels to find pods that would fail before you enforce a stricter level."
        }
      ];
    });
  }
};
