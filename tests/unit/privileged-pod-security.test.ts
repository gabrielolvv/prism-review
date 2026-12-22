import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { privilegedPodSecurityRule } from "../../src/rules/privileged-pod-security.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return privilegedPodSecurityRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const namespace = ["apiVersion: v1", "kind: Namespace", "metadata:", "  name: media", "  labels:", "    pod-security.kubernetes.io/enforce: privileged"];

export function testPrivilegedPodSecurityReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("apps/media/namespace.yaml", namespace)]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Pod Security turned off for a namespace");
  assert.deepEqual(finding?.lines, [6]);
  assert.equal(
    finding?.message,
    "Line 6 sets Pod Security to `privileged` for the `media` namespace. Any pod there can then run privileged, share the node's network and processes, and mount its folders, so whoever can deploy to it, or takes over one of its pods, can take over the node and the credentials on it."
  );
}

export function testPrivilegedPodSecurityReadsEachForm(): void {
  const cases: Array<[string, string[], RegExp]> = [
    ["k8s/ns.yaml", ["kind: Namespace", "metadata:", "  name: apps", "  labels:", "    \"pod-security.kubernetes.io/enforce\": \"privileged\""], /`apps` namespace/],
    ["kustomization.yaml", ["labels:", "  - pairs:", "      pod-security.kubernetes.io/enforce: privileged"], /a namespace/],
    ["infra/namespaces.tf", ["  metadata {", "    labels = {", "      \"pod-security.kubernetes.io/enforce\" = \"privileged\"", "    }"], /a namespace/],
    ["scripts/bootstrap.sh", ["kubectl label --overwrite ns jenkins pod-security.kubernetes.io/enforce=privileged"], /`jenkins` namespace/],
    [".github/workflows/deploy.yml", ["      - run: kubectl label namespace ci pod-security.kubernetes.io/enforce=privileged"], /`ci` namespace/],
    ["scripts/openshift.sh", ["oc label --overwrite ns builds pod-security.kubernetes.io/enforce=privileged"], /`builds` namespace/],
    ["argocd/apps/music.yaml", ["kind: Application", "spec:", "  syncPolicy:", "    managedNamespaceMetadata:", "      labels:", "        pod-security.kubernetes.io/enforce: privileged"], /a namespace/],
    ["pulumi/index.ts", ["  metadata: { name: \"apps\", labels: { \"pod-security.kubernetes.io/enforce\": \"privileged\" } },"], /`apps` namespace/],
    [
      "cluster/admission.yaml",
      ["apiVersion: apiserver.config.k8s.io/v1", "kind: AdmissionConfiguration", "plugins:", "  - name: PodSecurity", "    configuration:", "      kind: PodSecurityConfiguration", "      defaults:", "        enforce: \"privileged\""],
      /cluster's default Pod Security level/
    ]
  ];
  for (const [path, lines, message] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.match(result[0]?.message ?? "", message, path);
  }
}

export function testPrivilegedPodSecuritySkipsStricterLevelsAndOtherKinds(): void {
  const cases: Array<[string, string[]]> = [
    ["k8s/ns.yaml", ["kind: Namespace", "metadata:", "  name: apps", "  labels:", "    pod-security.kubernetes.io/enforce: baseline", "    pod-security.kubernetes.io/warn: privileged"]],
    // Policies and pods that name the label, and audit or warn levels.
    ["policies/require-psa.yaml", ["kind: ClusterPolicy", "spec:", "  rules:", "    - validate:", "        pattern:", "          metadata:", "            labels:", "              pod-security.kubernetes.io/enforce: privileged"]],
    ["scripts/check.sh", ["kubectl get ns -l pod-security.kubernetes.io/audit=privileged"]],
    ["k8s/ns.yaml", ["kind: Namespace", "metadata:", "  labels:", "    # pod-security.kubernetes.io/enforce: privileged"]],
    // Namespaces for node agents that need the level: networking, storage, and monitoring.
    ["k8s/ns.yaml", ["kind: Namespace", "metadata:", "  name: metallb-system", "  labels:", "    pod-security.kubernetes.io/enforce: privileged"]],
    ["cluster/apps/longhorn/namespace.yaml", ["kind: Namespace", "metadata:", "  name: {{ .Release.Namespace }}", "  labels:", "    pod-security.kubernetes.io/enforce: privileged"]],
    ["infra/csi.tf", ["  metadata {", "    name = \"democratic-csi\"", "    labels = {", "      \"pod-security.kubernetes.io/enforce\" = \"privileged\"", "    }"]],
    ["scripts/monitoring.sh", ["kubectl label ns monitoring pod-security.kubernetes.io/enforce=privileged"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testPrivilegedPodSecuritySkipsTestsAndCanBeDisabled(): void {
  assert.deepEqual(findings([added("test/e2e/namespace.yaml", namespace)]), []);
  assert.deepEqual(findings([added("examples/namespace.yaml", namespace)]), []);
  assert.deepEqual(findings([added("hack/kind/namespace.yaml", namespace)]), []);

  const config = prismConfigSchema.parse({ rules: { privilegedPodSecurity: { enabled: false } } });
  assert.deepEqual(findings([added("apps/media/namespace.yaml", namespace)], config), []);
}
