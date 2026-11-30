import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

type Kind = "cleartext" | "intent";
type Found = { line: number; kind: Kind };

const androidCode = /\.(?:java|kt)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:tests?|androidTest|testDebug|fixtures?|examples?|samples?|demos?|sample-app)(?:[\/_.-]|$)/i;
const commentLine = /^\s*(?:\/\/|\*|\/\*)/;

// A Java object exposed to every page the WebView loads, under a name scripts can call.
const bridge = /\.addJavascriptInterface\s*\(/;
// The rest of the line after `.loadUrl(`, since the argument can hold calls of its own.
const loadUrl = /\.loadUrl\s*\(\s*([^\n]*)/;
// Pages over plain HTTP, which anyone on the network path can change, apart from the device's own host.
const cleartextUrl = /^["']http:\/\/(?!localhost\b|127\.0\.0\.1\b|10\.0\.2\.2\b)/;
// URLs that come from another app or a link: intent extras, intent data, and deep link parameters.
const intentValue = /\bget(?:String|CharSequence)Extra\s*\(|\bgetIntent\s*\(\s*\)\s*\.\s*getData\b|\bintent\s*\.\s*(?:data|getData|extras|getExtras|getStringExtra)\b|\bgetQueryParameter\s*\(|\bdataString\b|\bgetDataString\s*\(/;
// Checks of where a URL points before it is loaded.
const hostCheck = /\.(?:getHost|host)\b|\ballowed(?:Hosts|Origins|Domains|Urls)\b|\bisTrusted\w*\s*\(|\bwhitelist\w*|\ballowlist\w*|startsWith\s*\(\s*["']https:\/\//i;

function risks(lines: ReturnType<typeof patchLines>): Found[] {
  const text = lines.map(({ content }) => content).join("\n");
  if (!bridge.test(text)) {
    return [];
  }
  const bridgeAdded = lines.some(({ content, added }) => added && bridge.test(content) && !commentLine.test(content));
  const found: Found[] = [];
  for (const { line, content, added } of lines) {
    const argument = loadUrl.exec(content)?.[1]?.trim();
    if (argument === undefined || commentLine.test(content) || (!added && !bridgeAdded)) {
      continue;
    }
    if (cleartextUrl.test(argument)) {
      found.push({ line, kind: "cleartext" });
      continue;
    }
    // The URL directly from an intent, or through a variable set from one in the file.
    const name = /^([A-Za-z_]\w*)\s*[,)]/.exec(argument)?.[1];
    const variable = name === undefined ? undefined : new RegExp(`\\b(?:val|var|String|final\\s+String)\\s+${name}\\s*(?::\\s*String\\??\\s*)?=\\s*([^;\\n]+)`).exec(text)?.[1];
    const direct = name === undefined && intentValue.test(argument);
    if ((direct || (variable !== undefined && intentValue.test(variable))) && !hostCheck.test(text)) {
      found.push({ line, kind: "intent" });
    }
  }
  return found;
}

export const webviewJsBridgeRule: Rule = {
  id: "webview-js-bridge",
  description:
    "Flags Android WebViews that expose Java objects with `addJavascriptInterface` and load pages over plain HTTP or from a URL another app or link supplies, so any script on those pages can call the app's code.",
  run({ files, config }) {
    if (!config.rules.webviewJsBridge.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !androidCode.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found = risks(patchLines(file.patch));
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const cleartext = found.some(({ kind }) => kind === "cleartext");
      const intent = found.some(({ kind }) => kind === "intent");
      const sources = [...(cleartext ? ["pages over plain HTTP, which anyone on the network can change"] : []), ...(intent ? ["a URL that another app or a link supplies, with no check of its host"] : [])];
      return [
        {
          ruleId: "webview-js-bridge",
          title: "WebView JavaScript bridge open to untrusted pages",
          severity: cleartext ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "load" : "loads"} ${sources.join(" and ")} into a WebView that exposes Java objects with \`addJavascriptInterface\`. Every script on those pages, and in their frames, can call the exposed methods with the app's permissions and data, and on Android 4.1 and older can run any code through reflection.`,
          recommendation:
            "Load only HTTPS pages from hosts the app trusts, and check the host of any URL from an intent or link before loading it. Prefer `WebViewCompat.addWebMessageListener` with `allowedOriginRules`, which only listed origins can reach, over `addJavascriptInterface`, and keep the exposed methods to what those pages need."
        }
      ];
    });
  }
};
