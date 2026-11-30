import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { spoofableBotCheckRule } from "../../src/rules/spoofable-bot-check.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return spoofableBotCheckRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const workflow = (trigger: string, condition: string, ...steps: string[]) => [
  "name: Dependabot auto-merge",
  `on: ${trigger}`,
  "permissions:",
  "  contents: write",
  "jobs:",
  "  automerge:",
  "    runs-on: ubuntu-latest",
  `    if: ${condition}`,
  "    steps:",
  ...steps.map((step) => `      ${step}`)
];

export function testSpoofableBotCheckReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added(".github/workflows/automerge.yml", workflow("pull_request_target", "github.actor == 'dependabot[bot]'", "- run: gh pr merge --auto --squash \"$PR_URL\""))
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Bot check that a fork can pass");
  assert.deepEqual(finding?.lines, [8]);
  assert.equal(
    finding?.message,
    "Line 8 trusts `dependabot[bot]` by `github.actor` in a workflow that runs with the repository's secrets and a write token. `github.actor` is whoever caused the latest event, not the pull request's author, so someone can open a pull request from a fork and get the bot to update it, and the check passes for their pull request, which this workflow then approves, merges, or checks out."
  );
}

export function testSpoofableBotCheckReadsEachForm(): void {
  const cases: Array<[string[], "high" | "warning"]> = [
    [workflow("pull_request_target", "${{ github.actor == 'renovate[bot]' }}", "- run: echo ok"), "warning"],
    [workflow("[pull_request_target]", "\"dependabot[bot]\" == github.triggering_actor", "- uses: hmarr/auto-approve-action@v4"), "high"],
    [workflow("workflow_run", "github.actor == 'dependabot[bot]'", "- run: ./deploy-preview.sh"), "warning"],
    [workflow("pull_request_target", "github.actor == 'dependabot[bot]'", "- uses: dependabot/fetch-metadata@v2", "  with:", "    skip-verification: true", "- run: gh pr merge --auto \"$PR_URL\""), "high"],
    // A shell check of the actor.
    [workflow("pull_request_target", "always()", "- run: |", "    if [ \"$GITHUB_ACTOR\" == \"dependabot[bot]\" ]; then gh pr review --approve \"$PR\"; fi"), "high"]
  ];
  for (const [lines, severity] of cases) {
    const result = findings([added(".github/workflows/bot.yml", lines)]);
    assert.equal(result.length, 1, lines.join(" | "));
    assert.equal(result[0]?.severity, severity, lines.join(" | "));
  }
}

export function testSpoofableBotCheckSkipsAuthorChecksAndUnprivilegedTriggers(): void {
  const cases: string[][] = [
    // The pull request's author, or a pull request from this repository.
    workflow("pull_request_target", "github.event.pull_request.user.login == 'dependabot[bot]'", "- run: gh pr merge --auto \"$PR_URL\""),
    workflow("pull_request_target", "github.actor == 'dependabot[bot]' && github.event.pull_request.head.repo.full_name == github.repository", "- run: gh pr merge --auto \"$PR_URL\""),
    // Triggers without the base repository's secrets, and checks that only skip the bot.
    workflow("pull_request", "github.actor == 'dependabot[bot]'", "- run: gh pr merge --auto \"$PR_URL\""),
    workflow("pull_request_target", "github.actor != 'dependabot[bot]'", "- run: echo ok"),
    workflow("push", "github.actor == 'github-actions[bot]'", "- run: echo ok"),
    // Dependabot's metadata action, which checks the pull request's author itself.
    workflow("pull_request_target", "github.actor == 'dependabot[bot]'", "- uses: dependabot/fetch-metadata@v2", "  id: metadata", "- run: gh pr review --approve \"$PR_URL\""),
    // Comments.
    workflow("pull_request_target", "always()", "# if: github.actor == 'dependabot[bot]'")
  ];
  for (const lines of cases) {
    assert.deepEqual(findings([added(".github/workflows/bot.yml", lines)]), [], lines.join(" | "));
  }
}

export function testSpoofableBotCheckSkipsExamplesAndCanBeDisabled(): void {
  const lines = workflow("pull_request_target", "github.actor == 'dependabot[bot]'", "- run: gh pr merge --auto \"$PR_URL\"");
  assert.deepEqual(findings([added("examples/.github/workflows/automerge.yml", lines)]), []);
  assert.deepEqual(findings([added(".github/dependabot.yml", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { spoofableBotCheck: { enabled: false } } });
  assert.deepEqual(findings([added(".github/workflows/automerge.yml", lines)], config), []);
}
