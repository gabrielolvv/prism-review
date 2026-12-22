import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

const androidSource = /\.(?:java|kt)$/i;
// Tests, samples, Android's compatibility test suite, vulnerable-by-design labs, and scanners' rule
// fixtures, which write the pattern on purpose.
const testOrExample =
  /(?:^|[\/_.-])(?:tests?|testing|androidTest|testdata|fixtures?|examples?|samples?|demos?|sample-app|cts|vuln\w*|ctf)(?:[\/_.-]|$)|(?:^|\/)(?:docs?|Cts\w*|(?:sem|open)grep[^/]*|codeql[^/]*)\/|(?:Tests?|Spec)\.(?:java|kt)$/i;
const commentLine = /^\s*(?:\/\/|\*|\/\*)/;

// `PendingIntent.getActivity`, `getActivities`, `getService`, `getForegroundService`, and
// `getBroadcast`, whose second argument is the Intent the system will send.
const pendingIntentCall = /\bPendingIntent\s*\.\s*get(?:Activity|Activities|Service|ForegroundService|Broadcast)(?:AsUser)?\s*\(/;
const mutableFlag = /\bFLAG_MUTABLE\b/;
const immutableFlag = /\bFLAG_IMMUTABLE\b/;
// An Intent with no component: `new Intent()`, `Intent()`, or one built from an action alone.
const implicitConstructor = /^(?:new\s+)?Intent\s*\(\s*(?:\)|["'][\w.]+["']\s*\)|[A-Z_][\w.]*ACTION[\w.]*\s*\)|Intent\.ACTION_\w+\s*\))/;
// Constructors and calls that name the component or package the Intent goes to.
const explicitIntent =
  /::class\.java|\.class\b|\bComponentName\b|\.set(?:Class|ClassName|Component|Package)\s*\(|\.(?:component|`package`|package)\s*=|\bIntent\s*\(\s*(?:this|context|ctx|applicationContext|getApplicationContext\(\)|requireContext\(\)|[\w.]*[cC]ontext\b|[A-Z]\w*\.this)\s*,/;

// The Intent argument of the call, from the call to the end of the statement a few lines down.
function intentArgument(statement: string): string | undefined {
  const start = statement.search(pendingIntentCall);
  if (start < 0) {
    return undefined;
  }
  const args = statement.slice(statement.indexOf("(", start) + 1);
  // Skip the context and request code: split on commas outside parentheses.
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const character of args) {
    if (character === "(" || character === "[" || character === "{") {
      depth++;
    } else if (character === ")" || character === "]" || character === "}") {
      if (depth === 0) {
        break;
      }
      depth--;
    } else if (character === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
      continue;
    }
    current += character;
  }
  parts.push(current.trim());
  return parts[2];
}

// Whether the Intent the call wraps has no component, looking back for a variable's definition.
function isImplicit(argument: string, before: PatchLine[]): boolean {
  if (/^(?:new\s+)?Intent\s*\(/.test(argument)) {
    return implicitConstructor.test(argument) && !explicitIntent.test(argument);
  }
  const name = /^([A-Za-z_]\w*)$/.exec(argument)?.[1];
  if (name === undefined) {
    return false;
  }
  const definition = new RegExp(`\\b${name}\\s*(?::\\s*Intent\\s*)?=\\s*((?:new\\s+)?Intent\\s*\\([^\\n]*)`);
  const lines = before.map(({ content }) => content);
  const index = lines.map((content) => definition.test(content)).lastIndexOf(true);
  if (index < 0) {
    return false;
  }
  const constructor = definition.exec(lines[index] ?? "")?.[1] ?? "";
  // A later `setClass`, `setPackage`, or `component =` on the variable makes it explicit.
  const later = lines.slice(index).join("\n");
  return implicitConstructor.test(constructor) && !explicitIntent.test(constructor) && !explicitIntent.test(later);
}

export const mutablePendingIntentRule: Rule = {
  id: "mutable-pending-intent",
  description:
    "Flags Android PendingIntents created with `FLAG_MUTABLE` around an implicit Intent, one with no component or package, which any app that receives the PendingIntent can redirect while it runs with your app's identity.",
  run({ files, config }) {
    if (!config.rules.mutablePendingIntent.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !androidSource.test(file.path) ||
        file.patch === undefined ||
        testOrExample.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const lineNumbers: number[] = [];
      lines.forEach(({ line, content, added }, index) => {
        if (!added || commentLine.test(content) || !pendingIntentCall.test(content)) {
          return;
        }
        // The call's arguments may wrap over the next few lines.
        const statement = lines
          .slice(index, index + 6)
          .map((entry) => entry.content)
          .join(" ");
        const call = statement.slice(statement.search(pendingIntentCall));
        const end = call.indexOf(";") >= 0 ? call.indexOf(";") : call.length;
        const text = call.slice(0, end);
        if (!mutableFlag.test(text) || immutableFlag.test(text)) {
          return;
        }
        const argument = intentArgument(text);
        if (argument !== undefined && isImplicit(argument, lines.slice(Math.max(0, index - 25), index + 1))) {
          lineNumbers.push(line);
        }
      });
      if (lineNumbers.length === 0) {
        return [];
      }

      const { text, plural } = describeLines(lineNumbers);
      return [
        {
          ruleId: "mutable-pending-intent",
          title: "Mutable PendingIntent with an implicit Intent",
          severity: "high" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "create mutable PendingIntents" : "creates a mutable PendingIntent"} around an Intent that names no component or package. Any app that gets the PendingIntent, such as through a notification, a widget host, or another app it is handed to, can fill in the target and data, and Android then sends it with your app's identity and permissions, reaching your unexported activities, services, and content providers.`,
          recommendation:
            "Use `FLAG_IMMUTABLE` unless the receiver must change the Intent, as with inline reply or bubbles. When it must stay mutable, make the Intent explicit with `setClass`, `setComponent`, or `setPackage` first, so only your own component can receive it."
        }
      ];
    });
  }
};
