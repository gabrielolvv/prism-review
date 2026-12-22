import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { gcpWorkloadIdentityTrustRule } from "../../src/rules/gcp-workload-identity-trust.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return gcpWorkloadIdentityTrustRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const provider = (condition: string[] = []) => [
  "resource \"google_iam_workload_identity_pool_provider\" \"github\" {",
  "  workload_identity_pool_id          = google_iam_workload_identity_pool.ci.workload_identity_pool_id",
  "  workload_identity_pool_provider_id = \"github\"",
  "  attribute_mapping = {",
  "    \"google.subject\"       = \"assertion.sub\"",
  "    \"attribute.repository\" = \"assertion.repository\"",
  "  }",
  ...condition,
  "  oidc {",
  "    issuer_uri = \"https://token.actions.githubusercontent.com\"",
  "  }",
  "}"
];

export function testGcpWorkloadIdentityTrustReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("infra/wif.tf", provider())]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Workload Identity open to other repositories");
  assert.deepEqual(finding?.lines, [9]);
  assert.equal(
    finding?.message,
    "In line 9, the change trusts GitHub Actions tokens in a Workload Identity pool without an attribute condition that names your repositories or organization, though the service signs tokens for every one of its users. Anyone who can run a pipeline there, in any repository, can exchange its token for your service account's Google Cloud credentials."
  );

  const [binding] = findings([added("infra/iam.tf", ["  member = \"principalSet://iam.googleapis.com/projects/123456/locations/global/workloadIdentityPools/github-pool/*\""])]);
  assert.equal(binding?.severity, "warning");
  assert.match(binding?.message ?? "", /lets every identity in a Workload Identity pool impersonate a service account/);
}

export function testGcpWorkloadIdentityTrustReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    // A condition that checks something other than who runs the pipeline.
    ["infra/wif.tf", provider(["  attribute_condition = \"assertion.aud == 'https://iam.googleapis.com'\""])],
    ["scripts/setup-wif.sh", ["gcloud iam workload-identity-pools providers create-oidc github \\", "  --location=global --workload-identity-pool=ci \\", "  --issuer-uri=\"https://token.actions.githubusercontent.com\" \\", "  --attribute-mapping=\"google.subject=assertion.sub\""]],
    ["infra/gitlab.tf", ["resource \"google_iam_workload_identity_pool_provider\" \"gitlab\" {", "  oidc {", "    issuer_uri = \"https://gitlab.com\"", "  }", "}"]],
    ["config-connector/provider.yaml", ["kind: IAMWorkloadIdentityPoolProvider", "spec:", "  oidc:", "    issuerUri: https://app.terraform.io"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testGcpWorkloadIdentityTrustSkipsRestrictedProviders(): void {
  const cases: Array<[string, string[]]> = [
    ["infra/wif.tf", provider(["  attribute_condition = \"assertion.repository_owner == 'acme'\""])],
    ["scripts/setup-wif.sh", ["gcloud iam workload-identity-pools providers create-oidc github \\", "  --issuer-uri=\"https://token.actions.githubusercontent.com\" \\", "  --attribute-condition=\"assertion.repository=='acme/deploy'\""]],
    // A binding to one repository, and issuers that only sign your own tokens.
    ["infra/iam.tf", ["  member = \"principalSet://iam.googleapis.com/projects/123456/locations/global/workloadIdentityPools/ci/attribute.repository/acme/deploy\""]],
    ["infra/wif.tf", ["resource \"google_iam_workload_identity_pool_provider\" \"internal\" {", "  oidc {", "    issuer_uri = \"https://gitlab.acme.io\"", "  }", "}"]],
    // Conditions over several lines, and set from a variable.
    ["infra/wif.tf", provider(["  attribute_condition = <<-EOT", "    assertion.repository_owner_id == '${var.owner_id}' &&", "    assertion.ref == 'refs/heads/main'", "  EOT"])],
    ["infra/wif.tf", provider(["  attribute_condition = var.attribute_condition"])],
    ["scripts/setup-wif.sh", ["gcloud iam workload-identity-pools providers create-oidc github \\", "  --issuer-uri=\"https://token.actions.githubusercontent.com\" \\", "  --attribute-condition=\"$CONDITION\""]],
    // A pool for another cloud bound whole, and the same binding once the provider limits who gets in.
    ["infra/aws.tf", ["  member = \"principalSet://iam.googleapis.com/projects/123456/locations/global/workloadIdentityPools/aws-accounts/*\""]],
    ["infra/wif.tf", [...provider(["  attribute_condition = \"assertion.repository_owner == 'acme'\""]), "  member = \"principalSet://iam.googleapis.com/projects/123456/locations/global/workloadIdentityPools/github-pool/*\""]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testGcpWorkloadIdentityTrustSkipsTestsAndCanBeDisabled(): void {
  assert.deepEqual(findings([added("examples/wif/main.tf", provider())]), []);
  assert.deepEqual(findings([added("test/fixtures/main.tf", provider())]), []);

  const config = prismConfigSchema.parse({ rules: { gcpWorkloadIdentityTrust: { enabled: false } } });
  assert.deepEqual(findings([added("infra/wif.tf", provider())], config), []);
}
