import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { longLivedCloudKeyRule } from "../../src/rules/long-lived-cloud-key.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return longLivedCloudKeyRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testLongLivedCloudKeyReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("infra/ci-user.tf", ["resource \"aws_iam_user\" \"ci\" {", "  name = \"ci-deployer\"", "}", "", "resource \"aws_iam_access_key\" \"ci\" {", "  user = aws_iam_user.ci.name", "}"])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Long-lived cloud key created");
  assert.deepEqual(finding?.lines, [5]);
  assert.equal(
    finding?.message,
    "Line 5 creates an AWS access key, which stays valid for months or years: AWS and Google Cloud keys until someone revokes them, Azure secrets until their end date, two years by default. The secret is kept in the deployment's state, such as Terraform's state file, and usually copied into CI settings and laptops, where a leak goes unnoticed for as long as the key lives."
  );
}

export function testLongLivedCloudKeyReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    ["infra/gcp.tf", ["resource \"google_service_account_key\" \"deployer\" {", "  service_account_id = google_service_account.deployer.name", "}"]],
    ["infra/azure.tf", ["resource \"azuread_application_password\" \"ci\" {", "  application_id = azuread_application.ci.id", "}"]],
    ["infra/azure.tf", ["resource \"azuread_service_principal_password\" \"ci\" {}"]],
    ["cloudformation/ci.yaml", ["Resources:", "  CiKey:", "    Type: AWS::IAM::AccessKey", "    Properties:", "      UserName: !Ref CiUser"]],
    ["cdk/lib/ci-stack.ts", ["const key = new iam.AccessKey(this, 'CiKey', { user });"]],
    ["pulumi/index.ts", ["const key = new aws.iam.AccessKey(\"ci\", { user: user.name });"]],
    ["pulumi/__main__.py", ["key = gcp.serviceaccount.Key(\"deployer\", service_account_id=sa.name)"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testLongLivedCloudKeySkipsReferencesAndFederation(): void {
  const cases: Array<[string, string[]]> = [
    // Reading an existing key, roles, and federation.
    ["infra/ci.tf", ["data \"aws_iam_access_keys\" \"ci\" {", "  user = \"ci\"", "}"]],
    ["infra/ci.tf", ["resource \"aws_iam_openid_connect_provider\" \"github\" {", "  url = \"https://token.actions.githubusercontent.com\"", "}"]],
    ["infra/gcp.tf", ["resource \"google_iam_workload_identity_pool\" \"ci\" {}"]],
    // Comments.
    ["infra/ci.tf", ["# resource \"aws_iam_access_key\" \"ci\" {"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testLongLivedCloudKeySkipsTestsAndCanBeDisabled(): void {
  const lines = ["resource \"aws_iam_access_key\" \"ci\" {", "  user = \"ci\"", "}"];
  assert.deepEqual(findings([added("examples/complete/main.tf", lines)]), []);
  assert.deepEqual(findings([added("test/fixtures/main.tf", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { longLivedCloudKey: { enabled: false } } });
  assert.deepEqual(findings([added("infra/ci.tf", lines)], config), []);
}
