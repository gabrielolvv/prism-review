import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "universal" | "fileUrls";
type Found = { line: number; kind: Kind };

const appCode = /\.(?:java|kt|swift|m|mm|[cm]?[jt]sx?|dart|cs)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:tests?|androidTest|testDebug|uitests?|fixtures?|examples?|samples?|demos?|sample-app|example-app)(?:[\/_.-]|$)/i;
// WebView libraries and plugins that pass the setting through from a prop or option, and decompiled
// or vendored code.
const libraryPath =
  /(?:^|\/)(?:node_modules|vendor|Pods|third[_-]?party|smali\w*|decompiled|jadx\w*|\.pub-cache|\.history|CordovaLib|cordova-android|cordova-ios|phonegap[\w.-]*|platforms\/(?:android|ios))\/|\/org\/apache\/cordova\/|(?:^|\/)Engine\/Build\//i;
// Benchmarks and deliberately vulnerable apps for teaching and testing analysis tools.
const benchmarkPath = /bench(?:mark)?s?\b|TaintBench|DroidBench|ICC-?Bench|Ghera|vuln\w*|insecure-?bank|\bdiva\b|\bdvia\b|\bovaa\b|injured-?android|damn-?vulnerable/i;
// JSX's shorthand for a `true` prop: `<WebView allowFileAccessFromFileURLs />`, or the prop alone on its line.
const jsxFile = /\.[cm]?[jt]sx?$/i;
const jsxShorthand = (name: string) => new RegExp(`(?:<WebView\\b[^>]*\\s|^\\s*)${name}(?=\\s*(?:\\/?>|$)|\\s+[A-Za-z{])(?!\\s*=)`);
const universalShorthand = jsxShorthand("allowUniversalAccessFromFileURLs");
const fileUrlsShorthand = jsxShorthand("allowFileAccessFromFileURLs");
const commentLine = /^\s*(?:\/\/|\*|\/\*|#)/;

// Settings that let a page, in Java calls, Kotlin's `settings.allowFileAccessFromFileURLs = true`
// and `isAllow...` forms, React Native props, Flutter options, Xamarin and .NET MAUI's `AllowFileAccessFromFileURLs = true`, and Objective-C or Swift key-value calls loaded from a `file://` URL read any origin, or other local files.
const universal =
  /\bsetAllowUniversalAccessFromFileURLs\s*\(\s*true\s*\)|\b(?:is)?[Aa]llowUniversalAccessFromFileURLs\b\s*(?:=\s*\{\s*true\s*\}|[:=]\s*true\b|\(\s*true\s*\))|\.setValue\(\s*(?:true|kCFBooleanTrue|@YES|NSNumber\(value:\s*true\))\s*,\s*forKey:\s*@?"allowUniversalAccessFromFileURLs"|\bsetValue:\s*(?:@YES|@\(YES\)|@1)\s+forKey:\s*@"allowUniversalAccessFromFileURLs"/;
const fileUrls =
  /\bsetAllowFileAccessFromFileURLs\s*\(\s*true\s*\)|\b(?:is)?[Aa]llowFileAccessFromFileURLs\b\s*(?:=\s*\{\s*true\s*\}|[:=]\s*true\b|\(\s*true\s*\))|\.setValue\(\s*(?:true|kCFBooleanTrue|@YES|NSNumber\(value:\s*true\))\s*,\s*forKey:\s*@?"allowFileAccessFromFileURLs"|\bsetValue:\s*(?:@YES|@\(YES\)|@1)\s+forKey:\s*@"allowFileAccessFromFileURLs"/;

export const webviewFileAccessRule: Rule = {
  id: "webview-file-access",
  description:
    "Flags WebViews that let pages loaded from `file://` URLs read other origins or local files: `setAllowUniversalAccessFromFileURLs(true)` and `setAllowFileAccessFromFileURLs(true)` on Android, the same keys on iOS's WKWebView, and the `allowUniversalAccessFromFileURLs` and `allowFileAccessFromFileURLs` props in React Native and Flutter.",
  run({ files, config }) {
    if (!config.rules.webviewFileAccess.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !appCode.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        libraryPath.test(file.path) ||
        benchmarkPath.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found: Found[] = [];
      for (const { line, content: raw, added } of patchLines(file.patch)) {
        if (!added || commentLine.test(raw)) {
          continue;
        }
        // Backtick-quoted text in docs strings, messages, and Markdown only names the setting.
        const content = raw.replace(/`[^`\n]*`/g, "``");
        const jsx = jsxFile.test(file.path);
        if (universal.test(content) || (jsx && universalShorthand.test(content))) {
          found.push({ line, kind: "universal" });
        } else if (fileUrls.test(content) || (jsx && fileUrlsShorthand.test(content))) {
          found.push({ line, kind: "fileUrls" });
        }
      }
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const parts = [
        ...(found.some(({ kind }) => kind === "universal") ? ["read any website as the signed-in user"] : []),
        ...(found.some(({ kind }) => kind === "fileUrls") ? ["read the app's other local files, such as its databases and cached tokens"] : [])
      ];
      return [
        {
          ruleId: "webview-file-access",
          title: "WebView lets local pages read other files and origins",
          severity: found.some(({ kind }) => kind === "universal") ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${lineNumbers.length > 1 ? "let" : "lets"} a page loaded from a \`file://\` URL ${listOf(parts)}. A downloaded or cached HTML file, or a page that injects script into one, then runs with that access.`,
          recommendation:
            "Leave these settings off, which is the default. Serve bundled pages from `https://appassets.androidplatform.net` with `WebViewAssetLoader` on Android, or with a custom URL scheme handler on iOS, and turn off `setAllowFileAccess` unless the WebView must load `file://` pages."
        }
      ];
    });
  }
};
