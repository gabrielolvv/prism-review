import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { workflowAllSecretsRule } from "../../src/rules/workflow-all-secrets.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return workflowAllSecretsRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const job = (...steps: string[]) => ["on: push", "jobs:", "  deploy:", "    runs-on: ubuntu-latest", "    steps:", ...steps.map((step) => `      ${step}`)];

export function testWorkflowAllSecretsReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added(".github/workflows/deploy.yml", job("- uses: oNaiPs/secrets-to-env-action@v1", "  with:", "    secrets: ${{ toJSON(secrets) }}", "- run: ./deploy.sh"))
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Workflow exposes every secret at once");
  assert.deepEqual(finding?.lines, [8]);
  assert.equal(
    finding?.message,
    "In line 8, the workflow passes every secret at once with `toJSON(secrets)`. Any action or script that runs there can read all of the repository's and organization's secrets, not just the ones the step needs."
  );
}

export function testWorkflowAllSecretsReadsEachForm(): void {
  const cases: Array<[string[], "high" | "warning"]> = [
    // Every secret written to a file or the log.
    [job("- run: echo '${{ toJson(secrets) }}' > .secrets"), "high"],
    [job("- run: echo \"${{ toJSON(secrets) }}\""), "high"],
    [job("- env:", "    ALL_SECRETS: ${{ tojson(secrets) }}", "  run: jq -r 'keys[]' <<< \"$ALL_SECRETS\""), "warning"],
    // Secrets picked by a computed name.
    [job("- run: ./publish.sh", "  env:", "    TOKEN: ${{ secrets[format('{0}_TOKEN', matrix.registry)] }}"), "warning"],
    [job("- env:", "    KEY: ${{ secrets[inputs.environment] }}", "  run: ./deploy.sh"), "warning"]
  ];
  for (const [lines, severity] of cases) {
    const result = findings([added(".github/workflows/deploy.yml", lines)]);
    assert.equal(result.length, 1, lines.join(" | "));
    assert.equal(result[0]?.severity, severity, lines.join(" | "));
  }
  assert.equal(findings([added(".github/actions/deploy/action.yml", ["runs:", "  using: composite", "  steps:", "    - run: echo '${{ toJSON(secrets) }}'"])]).length, 1);
}

export function testWorkflowAllSecretsSkipsNamedSecrets(): void {
  const cases: string[][] = [
    // Secrets by name, including the bracket form with a fixed name.
    job("- env:", "    NPM_TOKEN: ${{ secrets.NPM_TOKEN }}", "    DEPLOY_KEY: ${{ secrets['DEPLOY_KEY'] }}", "  run: npm publish"),
    // `secrets` as a variable in a script, not the context.
    job("- uses: actions/github-script@v7", "  with:", "    script: |", "      for (const name of names) secrets[name] = loaded.secrets[name];"),
    // Other contexts as JSON, and comments.
    job("- run: echo '${{ toJSON(github.event) }}'"),
    job("# - run: echo '${{ toJSON(secrets) }}'")
  ];
  for (const lines of cases) {
    assert.deepEqual(findings([added(".github/workflows/deploy.yml", lines)]), [], lines.join(" | "));
  }
}

export function testWorkflowAllSecretsSkipsExamplesAndCanBeDisabled(): void {
  const lines = job("- run: echo '${{ toJSON(secrets) }}' > .secrets");
  assert.deepEqual(findings([added("examples/.github/workflows/deploy.yml", lines)]), []);
  assert.deepEqual(findings([added("docs/deploy.yml", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { workflowAllSecrets: { enabled: false } } });
  assert.deepEqual(findings([added(".github/workflows/deploy.yml", lines)], config), []);
}
