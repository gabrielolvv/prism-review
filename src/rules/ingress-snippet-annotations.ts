import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "snippets" | "riskLevel" | "nginxSnippets";
type Found = { line: number; kind: Kind };

const settingsFile = /\.(?:ya?ml|json|tf|hcl|sh|bash|tpl|tmpl|toml)$|(?:^|\/)(?:Dockerfile[^/]*|Makefile)$/i;
const documentation = /\.(?:md|mdx|markdown|rst|txt|adoc|html?)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ|tests?|testdata|fixtures?|examples?|samples?|demos?|kind|minikube|local|dev)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|\/\/|\*)/;
// Scripts that print or check the setting rather than set it.
const checkOrMessage = /\b(?:echo|printf|grep|jq|yq)\b|^\s*(?:\[\[|if\s+\[)/;

const trueValue = String.raw`["']?(?:true|True|TRUE)["']?`;
// ingress-nginx: snippets allowed in its ConfigMap, Helm values, `--set`, and Terraform's `helm_release`.
const snippetSetting = new RegExp(
  String.raw`["']?allow-snippet-annotations["']?\s*[:=]\s*${trueValue}|["']?allowSnippetAnnotations["']?\s*[:=]\s*${trueValue}|controller\.allowSnippetAnnotations\s*=\s*true\b|controller\.config\.allow-snippet-annotations\s*=\s*["']?true`
);
// The annotation risk level that, from ingress-nginx 1.12, lets snippets and other critical annotations in.
const riskLevelSetting = /["']?annotations-risk-level["']?\s*[:=]\s*["']?Critical\b|annotations-risk-level\s*=\s*["']?Critical\b/;
// F5's NGINX Ingress Controller: snippets turned on by flag or Helm value.
const nginxSnippetSetting = new RegExp(String.raw`-enable-snippets(?:=true\b|\s*$|["'\s,\]])|["']?enableSnippets["']?\s*[:=]\s*${trueValue}|controller\.enableSnippets\s*=\s*true\b`);
// Terraform `set` blocks name the setting on one line and set its value on the next.
const setName = /\bname\s*=\s*["'](controller\.(?:allowSnippetAnnotations|enableSnippets|config\.allow-snippet-annotations|config\.annotations-risk-level))["']/;
// A Helm template line that sets the value only when the chart's value asks for it.
const templateCondition = /\{\{-?\s*(?:if|with)\b/;

function settings(lines: PatchLine[]): Found[] {
  const found: Found[] = [];
  lines.forEach(({ line, content, added }, index) => {
    if (!added || commentLine.test(content) || checkOrMessage.test(content)) {
      return;
    }
    if (templateCondition.test(lines[index - 1]?.content ?? "")) {
      return;
    }
    const name = setName.exec(content)?.[1];
    if (name !== undefined) {
      const value = lines
        .slice(index, index + 3)
        .map(({ content: text }) => text)
        .join(" ");
      if (/\bvalue\s*=\s*["']?(?:true|Critical)\b/.test(value)) {
        found.push({ line, kind: /annotations-risk-level/.test(name) ? "riskLevel" : /enableSnippets/.test(name) ? "nginxSnippets" : "snippets" });
      }
      return;
    }
    if (snippetSetting.test(content)) {
      found.push({ line, kind: "snippets" });
    } else if (riskLevelSetting.test(content)) {
      found.push({ line, kind: "riskLevel" });
    } else if (nginxSnippetSetting.test(content)) {
      found.push({ line, kind: "nginxSnippets" });
    }
  });
  return found;
}

const phrases: Record<Kind, string> = {
  snippets: "allows ingress-nginx's snippet annotations",
  riskLevel: "sets ingress-nginx's `annotations-risk-level` to `Critical`, which accepts snippets and its other most dangerous annotations",
  nginxSnippets: "turns on snippets in F5's NGINX Ingress Controller"
};

export const ingressSnippetAnnotationsRule: Rule = {
  id: "ingress-snippet-annotations",
  description:
    "Warns about ingress controllers that let anyone who can create an Ingress add raw NGINX configuration: ingress-nginx's `allow-snippet-annotations` and `annotations-risk-level: Critical`, and F5's NGINX `enable-snippets`.",
  run({ files, config }) {
    if (!config.rules.ingressSnippetAnnotations.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !settingsFile.test(file.path) ||
        file.patch === undefined ||
        documentation.test(file.path) ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found = settings(patchLines(file.patch));
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      return [
        {
          ruleId: "ingress-snippet-annotations",
          title: "Ingress authors can inject NGINX configuration",
          severity: "warning" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the change ${listOf(kinds.map((kind) => phrases[kind]))}. Anyone who can create or edit an Ingress in any namespace can then add raw NGINX configuration to the controller, which runs with access to every Secret it serves, and in ingress-nginx's case every Secret in the cluster, as in CVE-2021-25742.`,
          recommendation:
            "Leave snippets off, as the controllers do by default, and use dedicated annotations or a ConfigMap that only cluster administrators can change instead. If some Ingresses need snippets, run a separate controller with its own IngressClass for them, and limit who can create Ingresses for that class."
        }
      ];
    });
  }
};
