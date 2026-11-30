import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { webviewJsBridgeRule } from "../../src/rules/webview-js-bridge.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return webviewJsBridgeRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const activity = (...body: string[]) => [
  "public class BrowserActivity extends Activity {",
  "  protected void onCreate(Bundle state) {",
  "    WebView web = findViewById(R.id.web);",
  "    web.getSettings().setJavaScriptEnabled(true);",
  "    web.addJavascriptInterface(new AppBridge(this), \"Android\");",
  ...body.map((line) => `    ${line}`),
  "  }",
  "}"
];

export function testWebviewJsBridgeReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("app/src/main/java/com/acme/BrowserActivity.java", activity("web.loadUrl(\"http://portal.acme.com/app\");"))]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "WebView JavaScript bridge open to untrusted pages");
  assert.deepEqual(finding?.lines, [6]);
  assert.equal(
    finding?.message,
    "Line 6 loads pages over plain HTTP, which anyone on the network can change into a WebView that exposes Java objects with `addJavascriptInterface`. Every script on those pages, and in their frames, can call the exposed methods with the app's permissions and data, and on Android 4.1 and older can run any code through reflection."
  );
}

export function testWebviewJsBridgeReadsEachSource(): void {
  const cases: Array<[string, string[], "high" | "warning"]> = [
    // URLs from intents and deep links, directly and through a variable.
    ["app/src/main/java/com/acme/BrowserActivity.java", activity("web.loadUrl(getIntent().getStringExtra(\"url\"));"), "warning"],
    ["app/src/main/java/com/acme/BrowserActivity.java", activity("String target = getIntent().getData().toString();", "web.loadUrl(target);"), "warning"],
    ["app/src/main/kotlin/com/acme/BrowserActivity.kt", ["webView.addJavascriptInterface(Bridge(), \"Native\")", "val link = intent.data?.getQueryParameter(\"next\")", "webView.loadUrl(link)"], "warning"]
  ];
  for (const [path, lines, severity] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.equal(result[0]?.severity, severity, `${path}: ${lines.join(" | ")}`);
  }
}

export function testWebviewJsBridgeSkipsTrustedPages(): void {
  const cases: string[][] = [
    // HTTPS and bundled pages, and the emulator's host.
    activity("web.loadUrl(\"https://portal.acme.com/app\");"),
    activity("web.loadUrl(\"file:///android_asset/index.html\");"),
    activity("web.loadUrl(\"http://10.0.2.2:8080/\");"),
    // Intent URLs checked against trusted hosts.
    activity("String target = getIntent().getStringExtra(\"url\");", "if (!Uri.parse(target).getHost().equals(\"acme.com\")) return;", "web.loadUrl(target);"),
    // No bridge, and comments.
    ["web.loadUrl(\"http://portal.acme.com/app\");"],
    activity("// web.loadUrl(\"http://portal.acme.com/app\");")
  ];
  for (const lines of cases) {
    assert.deepEqual(findings([added("app/src/main/java/com/acme/BrowserActivity.java", lines)]), [], lines.join(" | "));
  }
}

export function testWebviewJsBridgeSkipsTestsAndCanBeDisabled(): void {
  const lines = activity("web.loadUrl(\"http://portal.acme.com/app\");");
  assert.deepEqual(findings([added("app/src/androidTest/java/com/acme/BrowserTest.java", lines)]), []);
  assert.deepEqual(findings([added("samples/browser/src/main/java/Browser.java", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { webviewJsBridge: { enabled: false } } });
  assert.deepEqual(findings([added("app/src/main/java/com/acme/BrowserActivity.java", lines)], config), []);
}
