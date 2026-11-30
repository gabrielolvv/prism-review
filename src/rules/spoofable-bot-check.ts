import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Found = { line: number; bot: string };

const workflowFile = /(?:^|\/)\.github\/workflows\/[^/]+\.ya?ml$/i;
const exampleWorkflow = /(?:^|[\/_.-])(?:examples?|samples?|demos?|templates?|fixtures?|testdata)(?:[\/_.-]|$)/i;
const jobsKey = /^jobs\s*:\s*(?:#.*)?$/;
const commentLine = /^\s*#/;

// Triggers that run with the base repository's secrets and a write token, and whose actor is whoever
// caused the latest event on the pull request.
const privilegedTrigger =
  /^\s*on\s*:.*\b(?:pull_request_target|workflow_run)\b|^\s*-\s*(?:pull_request_target|workflow_run)\s*(?:#.*)?$|^\s+(?:pull_request_target|workflow_run)\s*:/m;
// `github.actor == 'dependabot[bot]'`, either way round, and the same check on `GITHUB_ACTOR` in a script.
const actorIsBot =
  /\bgithub\.(?:actor|triggering_actor)\s*==\s*["']([\w.-]+\[bot\])["']|["']([\w.-]+\[bot\])["']\s*==\s*github\.(?:actor|triggering_actor)\b|\$\{?GITHUB_(?:TRIGGERING_)?ACTOR\}?["']?\s*==?\s*["']([\w.-]+\[bot\])["']/;
// Checks of who opened the pull request, or that it comes from this repository, which a fork cannot fake.
const authorGuard =
  /\bpull_request\.user\.login\b|\bhead\.repo\.full_name\s*==|\bhead_repository\.full_name\s*==|\bhead\.repo\.fork\s*==\s*false|!\s*github\.event\.pull_request\.head\.repo\.fork/;
// What the bot check then lets through: approving or merging, or running the pull request's code.
const privilegedAction =
  /\bgh\s+pr\s+(?:merge|review\b[^\n]*--approve)|auto-?merge|auto-?approve|\bapprove\b|\bmerge\b[^\n]*--(?:auto|squash|rebase|merge)|pull_request\.head\.(?:sha|ref)|github\.head_ref/i;

export const spoofableBotCheckRule: Rule = {
  id: "spoofable-bot-check",
  description:
    "Flags `pull_request_target` and `workflow_run` workflows that trust a bot by `github.actor`, such as `github.actor == 'dependabot[bot]'`, which anyone can satisfy by getting the bot to update their pull request.",
  run({ files, config }) {
    if (!config.rules.spoofableBotCheck.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !workflowFile.test(file.path) ||
        file.patch === undefined ||
        exampleWorkflow.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }
      const lines = patchLines(file.patch);
      // `dependabot/fetch-metadata` checks that Dependabot opened the pull request and fails otherwise,
      // which stops the steps after it, unless its verification is skipped.
      const whole = lines.map(({ content }) => content).join("\n");
      if (/uses\s*:\s*["']?dependabot\/fetch-metadata@/.test(whole) && !/skip-verification\s*:\s*["']?true/.test(whole)) {
        return [];
      }
      const jobsStart = lines.findIndex(({ content }) => jobsKey.test(content));
      const triggers = (jobsStart < 0 ? [] : lines.slice(0, jobsStart)).filter(({ content }) => !commentLine.test(content));
      if (!privilegedTrigger.test(triggers.map(({ content }) => content).join("\n"))) {
        return [];
      }
      const triggerAdded = triggers.some(({ content, added }) => added && privilegedTrigger.test(content));

      const found: Found[] = [];
      lines.forEach(({ line, content, added }, index) => {
        const match = actorIsBot.exec(content);
        if (match === null || commentLine.test(content) || (!added && !triggerAdded)) {
          return;
        }
        // A guard on the same condition, which may span the next lines of an `if: |` block.
        const condition = lines
          .slice(Math.max(0, index - 2), index + 4)
          .map(({ content: text }) => text)
          .join(" ");
        if (authorGuard.test(condition)) {
          return;
        }
        found.push({ line, bot: match[1] ?? match[2] ?? match[3] ?? "" });
      });
      if (found.length === 0) {
        return [];
      }

      const text = lines
        .slice(jobsStart)
        .filter(({ content }) => !commentLine.test(content) && !/^\s*(?:-\s*)?(?:name|if)\s*:|^ {2}["']?[\w-]+["']?\s*:\s*(?:#.*)?$/.test(content))
        .map(({ content }) => content)
        .join("\n");
      const high = privilegedAction.test(text);
      const lineNumbers = found.map(({ line }) => line);
      const { text: where, plural } = describeLines(lineNumbers);
      const bots = [...new Set(found.map(({ bot }) => `\`${bot}\``))];
      return [
        {
          ruleId: "spoofable-bot-check",
          title: "Bot check that a fork can pass",
          severity: high ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${where} ${plural ? "trust" : "trusts"} ${listOf(bots)} by \`github.actor\` in a workflow that runs with the repository's secrets and a write token. \`github.actor\` is whoever caused the latest event, not the pull request's author, so someone can open a pull request from a fork and get the bot to update it, and the check passes for their pull request${high ? ", which this workflow then approves, merges, or checks out" : ""}.`,
          recommendation:
            "Check who opened the pull request instead, with `github.event.pull_request.user.login == 'dependabot[bot]'`, and that it comes from this repository, with `github.event.pull_request.head.repo.full_name == github.repository`. For Dependabot, `dependabot/fetch-metadata` after that check gives the update's details."
        }
      ];
    });
  }
};
