import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "all" | "dynamic";
type Found = { line: number; kind: Kind; dumped: boolean };

const workflowFile = /(?:^|\/)\.github\/(?:workflows\/[^/]+|actions\/[^/]+\/action)\.ya?ml$|(?:^|\/)action\.ya?ml$/i;
const exampleWorkflow = /(?:^|[\/_.-])(?:examples?|samples?|demos?|templates?|fixtures?|testdata)(?:[\/_.-]|$)/i;
const commentLine = /^\s*#/;

// `${{ toJSON(secrets) }}`, which hands every secret the workflow can read to one step.
const allSecrets = /\btoJSON\s*\(\s*secrets\s*\)/i;
// `secrets[...]` with a computed name, which makes GitHub send every secret to the runner.
const dynamicSecret = /\bsecrets\s*\[\s*(?!["'][\w-]+["']\s*\])/;
// Writing the secrets to a file, the log, or an artifact.
const dumped = /\b(?:echo|printf|cat|tee)\b|>>?\s*["']?[\w./$-]/;

// The text of each `${{ ... }}` expression on a line, found with `indexOf` so that long lines stay linear.
// Code in scripts, such as `secrets[name]` in JavaScript, is not the `secrets` context.
function expressions(content: string): string[] {
  const found: string[] = [];
  let start = content.indexOf("${{");
  while (start >= 0) {
    const end = content.indexOf("}}", start + 3);
    if (end < 0) {
      break;
    }
    found.push(content.slice(start + 3, end));
    start = content.indexOf("${{", end + 2);
  }
  return found;
}

export const workflowAllSecretsRule: Rule = {
  id: "workflow-all-secrets",
  description:
    "Warns about GitHub Actions workflows that pass every secret at once, with `toJSON(secrets)`, or read `secrets[...]` with a computed name, which makes GitHub send every secret to the runner.",
  run({ files, config }) {
    if (!config.rules.workflowAllSecrets.enabled) {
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

      const found: Found[] = [];
      for (const { line, content, added } of patchLines(file.patch)) {
        if (!added || commentLine.test(content)) {
          continue;
        }
        const inside = expressions(content);
        if (inside.some((text) => allSecrets.test(text))) {
          found.push({ line, kind: "all", dumped: dumped.test(content.replace(allSecrets, "")) });
        } else if (inside.some((text) => dynamicSecret.test(text))) {
          found.push({ line, kind: "dynamic", dumped: false });
        }
      }
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = found.map(({ line }) => line);
      const { text } = describeLines(lineNumbers);
      const high = found.some((entry) => entry.dumped);
      const phrases = [
        ...(found.some(({ kind }) => kind === "all") ? ["passes every secret at once with `toJSON(secrets)`"] : []),
        ...(found.some(({ kind }) => kind === "dynamic") ? ["reads `secrets[...]` with a computed name, which makes GitHub send every secret to the runner"] : [])
      ];
      return [
        {
          ruleId: "workflow-all-secrets",
          title: "Workflow exposes every secret at once",
          severity: high ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the workflow ${listOf(phrases)}. Any action or script that runs there can read all of the repository's and organization's secrets, not just the ones the step needs${high ? ", and this step writes them to a file or the log, where GitHub's masking of single values can miss them" : ""}.`,
          recommendation:
            "Pass each secret the step needs by name, such as `env: NPM_TOKEN: ${{ secrets.NPM_TOKEN }}`, and pick secrets for a matrix or input with a fixed mapping or an environment per target instead of `secrets[...]`."
        }
      ];
    });
  }
};
