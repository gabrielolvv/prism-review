import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

type Found = { line: number; source: string; high: boolean };

const scriptFile = /\.(?:[cm]?[jt]sx?|vue|svelte|astro)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ|tests?|spec|__tests__|fixtures?|examples?|samples?|demos?|playground|storybook|mocks?|docs?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|\.storybook)\//i;
// Server code, where the option only silences the SDK's browser check, as in edge runtimes.
const serverPath =
  /(?:^|\/)(?:pages\/api|app\/(?:[^/]+\/)*api|api|server|servers|backend|functions|netlify\/functions|supabase\/functions|workers?|lambda|routes\/api|cli|scripts?|bin)\/|\.server\.[cm]?[jt]sx?$|(?:^|\/)route\.[cm]?[jt]s$|(?:^|\/)(?:\+server|hooks\.server)\.[jt]s$|(?:^|\/)middleware\.[jt]s$/i;
const commentLine = /^\s*(?:\/\/|\*|\/\*)/;

// The Stainless SDKs' switch, used by OpenAI, Anthropic, Groq, and others, that lets a client run in a
// browser, where its API key is readable by anyone who loads the page.
const allowBrowser = /\bdangerouslyAllowBrowser\s*:\s*(?:true|!0)\b/;
const apiKeySetting = /\b(?:apiKey|api_key|authToken|bearerToken)\s*:\s*([^,}\n]+)/;
// Keys built into the bundle: variables that frameworks expose to browsers, and string literals.
const publicVariable = /\b(?:NEXT_PUBLIC|VITE|REACT_APP|EXPO_PUBLIC|NUXT_PUBLIC|NUXT_ENV|GATSBY|VUE_APP|PUBLIC)_\w+/;
const literalKey = /^\s*["'`][\w-]{20,}["'`]\s*$/;
const placeholder = /your|x{4,}|placeholder|example|here|dummy|insert|replace|fake|enter/i;
// Other build-time variables, which bundlers may inline, as opposed to a key the user supplies.
const environmentVariable = /\b(?:process\.env|import\.meta\.env|Deno\.env)\b/;

// The text of the client's options around the switch: the constructor call that holds it.
function optionsAround(lines: PatchLine[], index: number): string {
  let start = index;
  for (let position = index; position >= Math.max(0, index - 15); position -= 1) {
    start = position;
    if (/\bnew\s+\w+|\bcreate\w*\s*\(|\b\w+\s*\(\s*\{/.test(lines[position]?.content ?? "")) {
      break;
    }
  }
  return lines
    .slice(start, index + 15)
    .map(({ content }) => content)
    .join("\n");
}

function exposedKeys(lines: PatchLine[]): Found[] {
  const found: Found[] = [];
  const text = lines.map(({ content }) => content).join("\n");
  lines.forEach(({ line, content, added }, index) => {
    if (!added || commentLine.test(content) || !allowBrowser.test(content)) {
      return;
    }
    const options = optionsAround(lines, index);
    let source = apiKeySetting.exec(options)?.[1]?.trim().replace(/,$/, "");
    // `apiKey` given as a variable: follow it to its assignment in the file.
    if (source !== undefined && /^[A-Za-z_$][\w$]*$/.test(source)) {
      const assigned = new RegExp(`\\b(?:const|let|var)\\s+${source.replace(/\$/g, "\\$")}\\s*(?::[^=]+)?=\\s*([^;\\n]+)`).exec(text)?.[1];
      source = assigned ?? source;
    }
    if (source === undefined) {
      return;
    }
    if (publicVariable.test(source) || (literalKey.test(source) && !placeholder.test(source))) {
      found.push({ line, source: publicVariable.exec(source)?.[0] ?? "a key written in the code", high: true });
    } else if (environmentVariable.test(source)) {
      found.push({ line, source: /(?:process\.env|import\.meta\.env)\.?\[?["']?(\w+)/.exec(source)?.[1] ?? "an environment variable", high: false });
    }
  });
  return found;
}

export const browserSecretKeyRule: Rule = {
  id: "browser-secret-key",
  description:
    "Flags API clients, such as OpenAI's and Anthropic's, allowed in the browser with `dangerouslyAllowBrowser: true` and given a key from a public build variable, a literal, or another environment variable, which ships the key to every visitor.",
  run({ files, config }) {
    if (!config.rules.browserSecretKey.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !scriptFile.test(file.path) ||
        file.patch === undefined ||
        /(?:^|\/)node_modules\//.test(file.path) ||
        /\.d\.[cm]?ts$/i.test(file.path) ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      if (serverPath.test(file.path)) {
        return [];
      }
      const found = exposedKeys(patchLines(file.patch));
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const high = found.some((entry) => entry.high);
      const sources = [...new Set(found.map(({ source }) => (source.includes(" ") ? source : `\`${source}\``)))];
      return [
        {
          ruleId: "browser-secret-key",
          title: "Secret API key sent to the browser",
          severity: high ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "allow" : "allows"} an API client in the browser with \`dangerouslyAllowBrowser: true\` and ${plural ? "give" : "gives"} it ${sources.join(" and ")}. ${high ? "The key is built into the JavaScript that every visitor downloads, so anyone can copy it and spend on the account, read its data, or use its quota." : "If the bundler inlines this variable, the key ships to every visitor; if it does not, the client has no key in the browser."}`,
          recommendation:
            "Keep secret keys on the server: call the API from a backend route or edge function that checks the user, and have the browser call that route. For browser-only apps, ask each user for their own key, or use short-lived tokens such as OpenAI's ephemeral Realtime keys."
        }
      ];
    });
  }
};
