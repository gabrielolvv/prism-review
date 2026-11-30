import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { ingressSnippetAnnotationsRule } from "../../src/rules/ingress-snippet-annotations.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return ingressSnippetAnnotationsRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testIngressSnippetAnnotationsReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("clusters/prod/ingress-nginx/values.yaml", ["controller:", "  allowSnippetAnnotations: true", "  config:", "    annotations-risk-level: Critical", "    use-forwarded-headers: \"true\""])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Ingress authors can inject NGINX configuration");
  assert.deepEqual(finding?.lines, [2, 4]);
  assert.equal(
    finding?.message,
    "In lines 2, 4, the change allows ingress-nginx's snippet annotations and sets ingress-nginx's `annotations-risk-level` to `Critical`, which accepts snippets and its other most dangerous annotations. Anyone who can create or edit an Ingress in any namespace can then add raw NGINX configuration to the controller, which runs with access to every Secret it serves, and in ingress-nginx's case every Secret in the cluster, as in CVE-2021-25742."
  );
}

export function testIngressSnippetAnnotationsReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    // ingress-nginx's ConfigMap, quoted and unquoted.
    ["k8s/ingress-nginx/configmap.yaml", ["kind: ConfigMap", "data:", "  allow-snippet-annotations: \"true\""]],
    ["k8s/ingress-nginx/configmap.yaml", ["data:", "  allow-snippet-annotations: true"]],
    // Terraform's helm_release, as a `set` block and in `values`.
    ["infra/ingress.tf", ["  set {", "    name  = \"controller.allowSnippetAnnotations\"", "    value = \"true\"", "  }"]],
    ["infra/ingress.tf", ["  values = [yamlencode({ controller = { allowSnippetAnnotations = true } })]"]],
    // `helm --set` and F5's NGINX Ingress Controller.
    ["scripts/install-ingress.sh", ["helm upgrade --install ingress-nginx ingress-nginx/ingress-nginx --set controller.allowSnippetAnnotations=true"]],
    ["deploy/nginx-ingress/values.yaml", ["controller:", "  enableSnippets: true"]],
    ["deploy/nginx-ingress/deployment.yaml", ["        args:", "          - -nginx-configmaps=$(POD_NAMESPACE)/nginx-config", "          - -enable-snippets"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testIngressSnippetAnnotationsSkipsSafeAndTemplatedSettings(): void {
  const cases: Array<[string, string[]]> = [
    // Snippets left off, and lower risk levels.
    ["k8s/ingress-nginx/configmap.yaml", ["data:", "  allow-snippet-annotations: \"false\"", "  annotations-risk-level: High"]],
    ["infra/ingress.tf", ["  set {", "    name  = \"controller.allowSnippetAnnotations\"", "    value = \"false\"", "  }"]],
    ["deploy/nginx-ingress/deployment.yaml", ["          - -enable-snippets=false"]],
    // The chart's own template, which sets the value only when asked, and comments.
    ["charts/ingress-nginx/templates/controller-configmap.yaml", ["{{- if .Values.controller.allowSnippetAnnotations }}", "  allow-snippet-annotations: \"true\"", "{{- end }}"]],
    ["k8s/ingress-nginx/values.yaml", ["  # allowSnippetAnnotations: true"]],
    ["scripts/check-ingress.sh", ["[[ \"$allow\" == \"true\" ]] || printf '%s\\n' 'set allow-snippet-annotations: \"true\" first'"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testIngressSnippetAnnotationsSkipsTestsAndCanBeDisabled(): void {
  const lines = ["controller:", "  allowSnippetAnnotations: true"];
  assert.deepEqual(findings([added("test/e2e/ingress/values.yaml", lines)]), []);
  assert.deepEqual(findings([added("hack/kind/values.yaml", lines)]), []);
  assert.deepEqual(findings([added("docs/ingress.md", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { ingressSnippetAnnotations: { enabled: false } } });
  assert.deepEqual(findings([added("values.yaml", lines)], config), []);
}
