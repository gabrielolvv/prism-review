import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { eksWildcardTrustRule } from "../../src/rules/eks-wildcard-trust.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return eksWildcardTrustRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const provider = "oidc.eks.us-east-1.amazonaws.com/id/EXAMPLED539D4633E53DE1B71EXAMPLE";
const trust = (subject: string) => [
  "{",
  "  \"Effect\": \"Allow\",",
  `  "Principal": { "Federated": "arn:aws:iam::111122223333:oidc-provider/${provider}" },`,
  "  \"Action\": \"sts:AssumeRoleWithWebIdentity\",",
  "  \"Condition\": {",
  `    "StringEquals": { "${provider}:aud": "sts.amazonaws.com" },`,
  `    "StringLike": { "${provider}:sub": "${subject}" }`,
  "  }",
  "}"
];

export function testEksWildcardTrustReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("iam/trust.json", trust("system:serviceaccount:*"))]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "EKS role any pod can assume");
  assert.deepEqual(finding?.lines, [7]);
  assert.equal(
    finding?.message,
    "Line 7 lets every service account in the EKS cluster assume this IAM role through the cluster's OIDC provider. Kubernetes gives each pod a token for its service account, so any pod in the cluster, including one an attacker deploys or takes over, can trade its token for the role's AWS credentials."
  );

  const [namespace] = findings([added("iam/trust.json", trust("system:serviceaccount:payments:*"))]);
  assert.equal(namespace?.severity, "warning");
  assert.match(namespace?.message ?? "", /every service account in a namespace/);
}

export function testEksWildcardTrustReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    // Only the audience is checked.
    ["iam/trust.json", trust("").filter((line) => !line.includes(":sub")).map((line) => line.replace("\"sts.amazonaws.com\" },", "\"sts.amazonaws.com\" }"))],
    ["infra/irsa.tf", ["module \"irsa\" {", "  source = \"terraform-aws-modules/iam/aws//modules/iam-role-for-service-accounts-eks\"", "  oidc_providers = {", "    main = {", "      provider_arn               = module.eks.oidc_provider_arn", "      namespace_service_accounts = [\"*:*\"]", "    }", "  }", "}"]],
    ["infra/role.tf", ["data \"aws_iam_policy_document\" \"assume\" {", "  statement {", "    actions = [\"sts:AssumeRoleWithWebIdentity\"]", "    principals {", "      type        = \"Federated\"", "      identifiers = [aws_iam_openid_connect_provider.eks.arn]", "    }", "    condition {", "      test     = \"StringLike\"", "      variable = \"${replace(aws_iam_openid_connect_provider.eks.url, \"https://\", \"\")}:sub\"", "      values   = [\"system:serviceaccount:*:*\"]", "    }", "  }", "}"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testEksWildcardTrustSkipsNamedServiceAccounts(): void {
  const cases: Array<[string, string[]]> = [
    ["iam/trust.json", trust("system:serviceaccount:payments:api")],
    ["infra/irsa.tf", ["module \"irsa\" {", "  source = \"terraform-aws-modules/iam/aws//modules/iam-role-for-service-accounts-eks\"", "  oidc_providers = {", "    main = {", "      provider_arn               = module.eks.oidc_provider_arn", "      namespace_service_accounts = [\"kube-system:aws-load-balancer-controller\"]", "    }", "  }", "}"]],
    // IAM actions with wildcards are a different question.
    ["iam/policy.json", ["{ \"Action\": [\"s3:*\"], \"Resource\": \"*\" }"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testEksWildcardTrustSkipsTestsAndCanBeDisabled(): void {
  const lines = trust("system:serviceaccount:*");
  assert.deepEqual(findings([added("examples/irsa/trust.json", lines)]), []);
  assert.deepEqual(findings([added("test/fixtures/trust.json", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { eksWildcardTrust: { enabled: false } } });
  assert.deepEqual(findings([added("iam/trust.json", lines)], config), []);
}
