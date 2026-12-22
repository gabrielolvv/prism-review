import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { webviewFileAccessRule } from "../../src/rules/webview-file-access.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return webviewFileAccessRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const activity = [
  "WebSettings settings = webView.getSettings();",
  "settings.setJavaScriptEnabled(true);",
  "settings.setAllowFileAccessFromFileURLs(true);",
  "settings.setAllowUniversalAccessFromFileURLs(true);",
  "webView.loadUrl(\"file:///android_asset/index.html\");"
];

export function testWebviewFileAccessReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("app/src/main/java/com/acme/HelpActivity.java", activity)]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "WebView lets local pages read other files and origins");
  assert.deepEqual(finding?.lines, [3, 4]);
  assert.equal(
    finding?.message,
    "Lines 3, 4 let a page loaded from a `file://` URL read any website as the signed-in user and read the app's other local files, such as its databases and cached tokens. A downloaded or cached HTML file, or a page that injects script into one, then runs with that access."
  );
}

export function testWebviewFileAccessReadsEachPlatform(): void {
  const [fileOnly] = findings([added("app/src/main/java/com/acme/Web.java", ["settings.setAllowFileAccessFromFileURLs(true);"])]);
  assert.equal(fileOnly?.severity, "warning");

  const cases: Array<[string, string[]]> = [
    ["app/src/main/kotlin/com/acme/Web.kt", ["webView.settings.allowUniversalAccessFromFileURLs = true"]],
    ["app/src/main/kotlin/com/acme/Web.kt", ["settings.isAllowFileAccessFromFileURLs = true"]],
    ["src/screens/Help.tsx", ["<WebView source={{ uri: localFile }} allowFileAccessFromFileURLs={true} />"]],
    ["src/screens/Help.tsx", ["<WebView allowUniversalAccessFromFileURLs originWhitelist={['*']} />"]],
    ["src/screens/Help.jsx", ["<WebView", "  source={{ uri: localFile }}", "  allowFileAccessFromFileURLs", "/>"]],
    ["src/Acme.Maui/MauiProgram.cs", ["settings.AllowFileAccessFromFileURLs = true;"]],
    ["lib/help_page.dart", ["initialSettings: InAppWebViewSettings(allowUniversalAccessFromFileURLs: true),"]],
    ["ios/Acme/HelpViewController.swift", ["config.preferences.setValue(true, forKey: \"allowFileAccessFromFileURLs\")"]],
    ["ios/Acme/HelpViewController.m", ["[config.preferences setValue:@YES forKey:@\"allowUniversalAccessFromFileURLs\"];"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testWebviewFileAccessSkipsSettingsLeftOff(): void {
  const cases: Array<[string, string[]]> = [
    ["app/src/main/java/com/acme/Web.java", ["settings.setAllowFileAccessFromFileURLs(false);", "settings.setAllowUniversalAccessFromFileURLs(false);"]],
    // A setting read from a prop or option is the library's, not the app's.
    ["android/src/main/java/com/reactnativecommunity/webview/RNCWebViewManager.java", ["view.getSettings().setAllowUniversalAccessFromFileURLs(allow);"]],
    ["src/screens/Help.tsx", ["<WebView allowFileAccessFromFileURLs={false} />"]],
    // The prop name in a type or a destructured option is not a setting.
    ["src/types.ts", ["  allowFileAccessFromFileURLs?: boolean;", "const { allowUniversalAccessFromFileURLs = false } = props;"]],
    ["app/src/main/java/com/acme/Web.java", ["// settings.setAllowUniversalAccessFromFileURLs(true);"]],
    ["src/rules/webview.ts", ["  description: \"Flags `setAllowUniversalAccessFromFileURLs(true)` on Android.\","]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testWebviewFileAccessSkipsLibrariesAndCanBeDisabled(): void {
  for (const path of ["node_modules/react-native-webview/android/Web.java", "platforms/android/CordovaLib/src/org/apache/cordova/engine/SystemWebViewEngine.java", ".history/src/Reader_20210128.js", "DroidBench/WebViewLeak/MainActivity.java", "app/src/androidTest/java/com/acme/WebTest.java", "examples/webview/MainActivity.java"]) {
    assert.deepEqual(findings([added(path, activity)]), [], path);
  }

  const config = prismConfigSchema.parse({ rules: { webviewFileAccess: { enabled: false } } });
  assert.deepEqual(findings([added("app/src/main/java/com/acme/HelpActivity.java", activity)], config), []);
}
