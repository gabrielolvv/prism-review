import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { browserSecretKeyRule } from "../../src/rules/browser-secret-key.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return browserSecretKeyRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const client = (key: string, constructor = "OpenAI") => [`const client = new ${constructor}({`, `  apiKey: ${key},`, "  dangerouslyAllowBrowser: true,", "});"];

export function testBrowserSecretKeyReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("src/lib/openai.ts", ["import OpenAI from 'openai';", ...client("import.meta.env.VITE_OPENAI_API_KEY")])]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Secret API key sent to the browser");
  assert.deepEqual(finding?.lines, [4]);
  assert.equal(
    finding?.message,
    "Line 4 allows an API client in the browser with `dangerouslyAllowBrowser: true` and gives it `VITE_OPENAI_API_KEY`. The key is built into the JavaScript that every visitor downloads, so anyone can copy it and spend on the account, read its data, or use its quota."
  );
}

export function testBrowserSecretKeyReadsEachSource(): void {
  const cases: Array<[string, string[], "high" | "warning"]> = [
    ["app/components/Chat.tsx", client("process.env.NEXT_PUBLIC_ANTHROPIC_KEY", "Anthropic"), "high"],
    ["src/groq.js", client("process.env.REACT_APP_GROQ_KEY", "Groq"), "high"],
    // A key through a variable, and a literal.
    ["src/ai.ts", ["const key = import.meta.env.VITE_OPENAI_KEY;", ...client("key")], "high"],
    ["src/ai.ts", client("'sk-proj-abcdefghijklmnopqrstuvwxyz0123'"), "high"],
    // Other build-time variables.
    ["src/ai.ts", client("process.env.OPENAI_API_KEY"), "warning"]
  ];
  for (const [path, lines, severity] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.equal(result[0]?.severity, severity, `${path}: ${lines.join(" | ")}`);
  }
}

export function testBrowserSecretKeySkipsUserKeysAndServerCode(): void {
  const cases: Array<[string, string[]]> = [
    // Keys each user supplies, from settings, storage, or a parameter.
    ["src/ai.ts", client("settings.openaiApiKey")],
    ["src/ai.ts", client("localStorage.getItem('openai-key') ?? ''")],
    ["src/ai.ts", ["export function makeClient(apiKey: string) {", ...client("apiKey"), "}"]],
    // Server code, where the switch only quiets the SDK's check.
    ["app/api/chat/route.ts", client("process.env.OPENAI_API_KEY")],
    ["supabase/functions/chat/index.ts", client("Deno.env.get('OPENAI_API_KEY')")],
    // The switch off, the SDK's own definitions, and comments.
    ["src/ai.ts", ["const client = new OpenAI({ apiKey: process.env.NEXT_PUBLIC_KEY, dangerouslyAllowBrowser: false });"]],
    ["src/client.ts", ["  if (!options.dangerouslyAllowBrowser && isRunningInBrowser()) {"]],
    ["src/ai.ts", client("'your-openai-api-key-goes-here'")],
    ["app/api/chat/route.ts", client("process.env.NEXT_PUBLIC_OPENAI_KEY")],
    ["src/ai.ts", ["// new OpenAI({ apiKey: import.meta.env.VITE_KEY, dangerouslyAllowBrowser: true })"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testBrowserSecretKeySkipsTestsAndCanBeDisabled(): void {
  const lines = client("import.meta.env.VITE_OPENAI_API_KEY");
  assert.deepEqual(findings([added("src/__tests__/ai.test.ts", lines)]), []);
  assert.deepEqual(findings([added("examples/chat/src/ai.ts", lines)]), []);
  assert.deepEqual(findings([added("src/types.d.ts", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { browserSecretKey: { enabled: false } } });
  assert.deepEqual(findings([added("src/ai.ts", lines)], config), []);
}
