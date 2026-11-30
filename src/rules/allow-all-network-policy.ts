import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "networkPolicy" | "istio" | "cilium";
type Found = { line: number; kind: Kind };

const manifestFile = /\.(?:ya?ml|tpl|j2)$/i;
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|kind|minikube|local|dev)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*#/;

const emptyRule = /^\s*-\s*\{\s*\}\s*(?:#.*)?$/;
const indentOf = (content: string) => /^\s*/.exec(content)?.[0].length ?? 0;

// The items of the list under `key:` in a document, by indentation.
function listUnder(lines: PatchLine[], key: RegExp): PatchLine[] {
  const start = lines.findIndex(({ content }) => key.test(content) && !commentLine.test(content));
  if (start < 0) {
    return [];
  }
  const indent = indentOf(lines[start]?.content ?? "");
  const items: PatchLine[] = [];
  for (const line of lines.slice(start + 1)) {
    if (line.content.trim() === "" || commentLine.test(line.content)) {
      continue;
    }
    const own = indentOf(line.content);
    if (own < indent || (own === indent && !/^\s*-/.test(line.content))) {
      break;
    }
    items.push(line);
  }
  return items;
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

function allowAll(document: PatchLine[]): Found[] {
  const text = document.map(({ content }) => content).join("\n");
  const kind = /^kind:\s*["']?(\w+)/m.exec(text)?.[1];
  const found: Found[] = [];
  if (kind === "NetworkPolicy" && /^ {2}podSelector:\s*\{\s*\}\s*$/m.test(text)) {
    // Every pod in the namespace takes ingress from anywhere: other namespaces, nodes, and outside.
    for (const item of listUnder(document, /^\s+ingress:\s*$/)) {
      if (emptyRule.test(item.content)) {
        found.push({ line: item.line, kind: "networkPolicy" });
      }
    }
  } else if (kind === "AuthorizationPolicy" && !/^\s+action:\s*["']?(?:DENY|AUDIT|CUSTOM)\b/m.test(text)) {
    // An ALLOW policy with an empty rule matches every request.
    for (const item of listUnder(document, /^\s+rules:\s*$/)) {
      if (emptyRule.test(item.content)) {
        found.push({ line: item.line, kind: "istio" });
      }
    }
  } else if ((kind === "CiliumNetworkPolicy" || kind === "CiliumClusterwideNetworkPolicy") && /^ {2}endpointSelector:\s*\{\s*\}\s*$/m.test(text)) {
    // Every endpoint reachable from the internet or from anything at all.
    for (const line of document) {
      if (/\bfromEntities:\s*\[[^\]]*\b(?:world|all)\b/.test(line.content) || (/^\s*-\s*["']?(?:world|all)["']?\s*$/.test(line.content) && /fromEntities/.test(text))) {
        found.push({ line: line.line, kind: "cilium" });
      }
    }
  }
  const kindAdded = document.some(({ content, added }) => added && /^kind:/.test(content));
  return found.filter(({ line }) => kindAdded || document.some((entry) => entry.line === line && entry.added));
}

const phrases: Record<Kind, string> = {
  networkPolicy: "a NetworkPolicy that lets every pod in the namespace take traffic from anywhere, other namespaces and outside the cluster included",
  istio: "an Istio AuthorizationPolicy whose empty rule allows every request",
  cilium: "a Cilium policy that lets the internet or any entity reach every endpoint it selects"
};

export const allowAllNetworkPolicyRule: Rule = {
  id: "allow-all-network-policy",
  description:
    "Warns about Kubernetes network and mesh policies that allow all traffic: a NetworkPolicy with `podSelector: {}` and an empty ingress rule, an Istio ALLOW AuthorizationPolicy with an empty rule, and Cilium policies open to `world` or `all`.",
  run({ files, config }) {
    if (!config.rules.allowAllNetworkPolicy.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !manifestFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found = documents(patchLines(file.patch)).flatMap(allowAll);
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      return [
        {
          ruleId: "allow-all-network-policy",
          title: "Network policy that allows all traffic",
          severity: "warning" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "add" : "adds"} ${listOf(kinds.map((kind) => phrases[kind]))}. Policies add up, so this one undoes the default deny and the narrower rules around it, and a compromised pod anywhere can reach these workloads.`,
          recommendation:
            "Allow only the sources each workload needs, with `podSelector` and `namespaceSelector` in NetworkPolicies, `from` and `to` in Istio rules, and specific endpoints or CIDRs in Cilium. Expose public services through an ingress controller and keep the other pods behind a default deny."
        }
      ];
    });
  }
};
