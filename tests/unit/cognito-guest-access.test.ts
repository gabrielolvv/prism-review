import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { cognitoGuestAccessRule } from "../../src/rules/cognito-guest-access.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return cognitoGuestAccessRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const pool = ["resource \"aws_cognito_identity_pool\" \"app\" {", "  identity_pool_name               = \"app\"", "  allow_unauthenticated_identities = true", "}"];

export function testCognitoGuestAccessReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("infra/cognito.tf", pool)]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Cognito identity pool open to guests");
  assert.deepEqual(finding?.lines, [3]);
  assert.equal(
    finding?.message,
    "Line 3 turns on guest access for a Cognito identity pool. Anyone with the pool's ID, which ships in every client app, can get AWS credentials for its unauthenticated role without signing in, and do whatever that role allows."
  );
}

export function testCognitoGuestAccessReadsEachForm(): void {
  const cases: Array<[string, string[], "high" | "warning"]> = [
    ["cloudformation/auth.yaml", ["  IdentityPool:", "    Type: AWS::Cognito::IdentityPool", "    Properties:", "      AllowUnauthenticatedIdentities: true"], "warning"],
    ["cdk/lib/auth-stack.ts", ["new cognito.CfnIdentityPool(this, 'Pool', { allowUnauthenticatedIdentities: true });"], "warning"],
    ["amplify/backend/auth/app/cli-inputs.json", ["{", "  \"allowUnauthenticatedIdentities\": true,", "  \"identityPoolName\": \"app\"", "}"], "warning"],
    ["template.yaml", ["      AllowUnauthenticatedIdentities: True"], "warning"],
    ["cdk/auth_stack.py", ["cognito.CfnIdentityPool(self, \"Pool\", allow_unauthenticated_identities=True)"], "warning"],
    // A guest role allowed every S3 action.
    ["infra/cognito.tf", [...pool, "data \"aws_iam_policy_document\" \"guest\" {", "  statement {", "    actions   = [\"s3:*\"]", "    resources = [\"*\"]", "  }", "}"], "high"]
  ];
  for (const [path, lines, severity] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.equal(result[0]?.severity, severity, `${path}: ${lines.join(" | ")}`);
  }
}

export function testCognitoGuestAccessSkipsClosedPools(): void {
  const cases: Array<[string, string[]]> = [
    ["infra/cognito.tf", ["  allow_unauthenticated_identities = false"]],
    ["cloudformation/auth.yaml", ["      AllowUnauthenticatedIdentities: false"]],
    ["infra/cognito.tf", ["  # allow_unauthenticated_identities = true"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testCognitoGuestAccessSkipsTestsAndCanBeDisabled(): void {
  assert.deepEqual(findings([added("examples/basic/main.tf", pool)]), []);
  assert.deepEqual(findings([added("test/fixtures/main.tf", pool)]), []);

  const config = prismConfigSchema.parse({ rules: { cognitoGuestAccess: { enabled: false } } });
  assert.deepEqual(findings([added("infra/cognito.tf", pool)], config), []);
}
