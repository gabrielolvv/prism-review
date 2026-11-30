import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { longLivedServiceAccountTokenRule } from "../../src/rules/long-lived-service-account-token.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return longLivedServiceAccountTokenRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const tokenSecret = [
  "apiVersion: v1",
  "kind: Secret",
  "metadata:",
  "  name: ci-deployer-token",
  "  annotations:",
  "    kubernetes.io/service-account.name: ci-deployer",
  "type: kubernetes.io/service-account-token"
];

export function testLongLivedServiceAccountTokenReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("deploy/ci-token.yaml", [...tokenSecret, "---", ...tokenSecret])]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Long-lived Kubernetes service account token");
  assert.deepEqual(finding?.lines, [7, 15]);
  assert.equal(
    finding?.message,
    "Lines 7, 15 create a Secret of type `kubernetes.io/service-account-token`, which Kubernetes fills with a service account token that never expires. Anyone who can read Secrets in the namespace, or finds a copy in a CI setting, kubeconfig, or log, can act as the service account until someone deletes the Secret or the token runs out."
  );

  const [admin] = findings([
    added("deploy/admin-user.yaml", [
      ...tokenSecret,
      "---",
      "apiVersion: rbac.authorization.k8s.io/v1",
      "kind: ClusterRoleBinding",
      "metadata:",
      "  name: ci-deployer",
      "roleRef:",
      "  apiGroup: rbac.authorization.k8s.io",
      "  kind: ClusterRole",
      "  name: cluster-admin"
    ])
  ]);
  assert.equal(admin?.severity, "high");
  assert.match(admin?.message ?? "", /binds a service account to `cluster-admin`/);
}

export function testLongLivedServiceAccountTokenReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    ["charts/dashboard/templates/token.yaml", ["kind: Secret", "type: \"kubernetes.io/service-account-token\""]],
    ["infra/k8s.tf", ["resource \"kubernetes_secret_v1\" \"ci\" {", "  type = \"kubernetes.io/service-account-token\"", "}"]],
    ["scripts/bootstrap.sh", ["kubectl create secret generic ci-token --type=kubernetes.io/service-account-token"]],
    ["scripts/bootstrap.sh", ["kubectl -n ci create token deployer --duration=8760h > token"]],
    ["scripts/bootstrap.sh", ["TOKEN=$(kubectl create token deployer --duration 720h0m0s)"]],
    ["pulumi/index.ts", ["new k8s.core.v1.Secret(\"ci\", { type: \"kubernetes.io/service-account-token\", metadata });"]],
    ["operator/token.py", ["body = client.V1Secret(metadata=meta, type=\"kubernetes.io/service-account-token\")"]],
    ["controllers/token.go", ["secret := &corev1.Secret{ObjectMeta: meta, Type: corev1.SecretTypeServiceAccountToken}"]],
    ["src/main/java/Token.java", ["new SecretBuilder().withNewMetadata().endMetadata().withType(\"kubernetes.io/service-account-token\").build();"]],
    ["tools/kubeconfig.py", ["secret['kind'] = 'Secret'", "secret['type'] = 'kubernetes.io/service-account-token'"]],
    // An OpenShift template's objects, and a manifest written by a script in a Tekton task.
    ["openshift/template.yaml", ["kind: Template", "objects:", "- kind: Secret", "  apiVersion: v1", "  type: kubernetes.io/service-account-token"]],
    ["tekton/kubeconfig-task.yaml", ["kind: Task", "spec:", "  steps:", "    - script: |", "        cat <<EOF | oc apply -f -", "        kind: Secret", "        type: kubernetes.io/service-account-token", "        EOF"]],
    ["scripts/token.sh", ["echo \"kind: Secret\" >> secret.yaml", "echo \"type: kubernetes.io/service-account-token\" >> secret.yaml"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testLongLivedServiceAccountTokenSkipsLookupsAndShortTokens(): void {
  const cases: Array<[string, string[]]> = [
    // Lookups and filters of existing Secrets.
    ["scripts/audit.sh", ["kubectl get secrets -A --field-selector type=kubernetes.io/service-account-token"]],
    ["controllers/token.go", ["if secret.Type == corev1.SecretTypeServiceAccountToken {"]],
    ["tools/audit.py", ["legacy = [s for s in secrets if s.type == \"kubernetes.io/service-account-token\"]"]],
    // Policies that match the type to block it.
    ["policies/restrict-token-secrets.yaml", ["kind: ClusterPolicy", "spec:", "  rules:", "    - validate:", "        deny:", "          type: kubernetes.io/service-account-token"]],
    // Listings of existing Secrets, log lines, and `kubectl describe` output.
    ["web/src/hooks/config.ts", ["{ name: 'default-token', namespace: 'default', type: 'kubernetes.io/service-account-token', dataCount: 3, age: '45d' },"]],
    ["tools/enum.py", ["print(f'Secret {ns}/{name} type=kubernetes.io/service-account-token')"]],
    ["notes/describe.py", ["DESCRIBE = '''", "Type:  kubernetes.io/service-account-token", "'''"]],
    // Scanners that look for the type, and capture-the-flag labs.
    ["peaso/checks/k8s.py", ["LEGACY = {\"type\": \"kubernetes.io/service-account-token\"}"]],
    ["NNSCTF/devops/solve.py", ["secret = {\"type\": \"kubernetes.io/service-account-token\"}"]],
    // Short-lived tokens.
    ["scripts/login.sh", ["kubectl create token deployer --duration=1h"]],
    ["scripts/login.sh", ["kubectl create token deployer"]],
    // Comments.
    ["deploy/token.yaml", ["kind: Secret", "# type: kubernetes.io/service-account-token"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testLongLivedServiceAccountTokenSkipsTestsAndCanBeDisabled(): void {
  assert.deepEqual(findings([added("test/e2e/token.yaml", tokenSecret)]), []);
  assert.deepEqual(findings([added("examples/dashboard/admin-user.yaml", tokenSecret)]), []);
  assert.deepEqual(findings([added("docs/tokens.yaml", tokenSecret)]), []);

  const config = prismConfigSchema.parse({ rules: { longLivedServiceAccountToken: { enabled: false } } });
  assert.deepEqual(findings([added("deploy/ci-token.yaml", tokenSecret)], config), []);
}
