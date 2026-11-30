import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { allowAllNetworkPolicyRule } from "../../src/rules/allow-all-network-policy.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return allowAllNetworkPolicyRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const networkPolicy = (selector: string, ...ingress: string[]) => [
  "apiVersion: networking.k8s.io/v1",
  "kind: NetworkPolicy",
  "metadata:",
  "  name: allow-all",
  "spec:",
  `  podSelector: ${selector}`,
  "  policyTypes:",
  "    - Ingress",
  "  ingress:",
  ...ingress.map((line) => `    ${line}`)
];

export function testAllowAllNetworkPolicyReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("k8s/payments/network-policy.yaml", networkPolicy("{}", "- {}"))]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Network policy that allows all traffic");
  assert.deepEqual(finding?.lines, [10]);
  assert.equal(
    finding?.message,
    "Line 10 adds a NetworkPolicy that lets every pod in the namespace take traffic from anywhere, other namespaces and outside the cluster included. Policies add up, so this one undoes the default deny and the narrower rules around it, and a compromised pod anywhere can reach these workloads."
  );
}

export function testAllowAllNetworkPolicyReadsEachPolicy(): void {
  const cases: Array<[string, string[]]> = [
    ["k8s/istio/allow-all.yaml", ["apiVersion: security.istio.io/v1", "kind: AuthorizationPolicy", "metadata:", "  name: allow-all", "  namespace: istio-system", "spec:", "  action: ALLOW", "  rules:", "  - {}"]],
    ["k8s/istio/allow-all.yaml", ["kind: AuthorizationPolicy", "spec:", "  rules:", "    - {}"]],
    ["k8s/cilium/open.yaml", ["apiVersion: cilium.io/v2", "kind: CiliumNetworkPolicy", "spec:", "  endpointSelector: {}", "  ingress:", "    - fromEntities:", "        - world"]],
    ["k8s/cilium/open.yaml", ["kind: CiliumClusterwideNetworkPolicy", "spec:", "  endpointSelector: {}", "  ingress:", "    - fromEntities: [all]"]],
    // A second document in a file.
    ["k8s/policies.yaml", ["kind: Service", "metadata:", "  name: api", "---", ...networkPolicy("{}", "- {}")]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testAllowAllNetworkPolicySkipsScopedPolicies(): void {
  const cases: Array<[string, string[]]> = [
    // A default deny, named sources, and one workload open on purpose.
    ["k8s/np.yaml", ["kind: NetworkPolicy", "spec:", "  podSelector: {}", "  policyTypes:", "    - Ingress"]],
    ["k8s/np.yaml", networkPolicy("{}", "- from:", "    - podSelector:", "        matchLabels:", "          app: frontend")],
    ["k8s/np.yaml", networkPolicy("", "  matchLabels:", "    app: ingress-nginx", "- {}")],
    // Istio DENY policies, and Cilium policies for the cluster or for one app.
    ["k8s/istio/deny.yaml", ["kind: AuthorizationPolicy", "spec:", "  action: DENY", "  rules:", "  - {}"]],
    ["k8s/cilium/np.yaml", ["kind: CiliumNetworkPolicy", "spec:", "  endpointSelector: {}", "  ingress:", "    - fromEntities: [cluster]"]],
    ["k8s/cilium/np.yaml", ["kind: CiliumNetworkPolicy", "spec:", "  endpointSelector:", "    matchLabels:", "      app: gateway", "  ingress:", "    - fromEntities: [world]"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testAllowAllNetworkPolicySkipsTestsAndCanBeDisabled(): void {
  const lines = networkPolicy("{}", "- {}");
  assert.deepEqual(findings([added("examples/allow-all.yaml", lines)]), []);
  assert.deepEqual(findings([added("deploy/kind/np.yaml", lines)]), []);
  assert.deepEqual(findings([added("docs/np.yaml", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { allowAllNetworkPolicy: { enabled: false } } });
  assert.deepEqual(findings([added("k8s/np.yaml", lines)], config), []);
}
