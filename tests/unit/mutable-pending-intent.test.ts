import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { mutablePendingIntentRule } from "../../src/rules/mutable-pending-intent.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return mutablePendingIntentRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testMutablePendingIntentReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("app/src/main/java/com/acme/Notifier.java", ["Intent intent = new Intent();", "PendingIntent pending = PendingIntent.getActivity(context, 0, intent, PendingIntent.FLAG_MUTABLE);"])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Mutable PendingIntent with an implicit Intent");
  assert.deepEqual(finding?.lines, [2]);
  assert.equal(
    finding?.message,
    "Line 2 creates a mutable PendingIntent around an Intent that names no component or package. Any app that gets the PendingIntent, such as through a notification, a widget host, or another app it is handed to, can fill in the target and data, and Android then sends it with your app's identity and permissions, reaching your unexported activities, services, and content providers."
  );
}

export function testMutablePendingIntentReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    ["app/src/main/kotlin/Alarm.kt", ["val pending = PendingIntent.getBroadcast(context, 1, Intent(), PendingIntent.FLAG_MUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)"]],
    ["app/src/main/kotlin/Share.kt", ["val intent = Intent(Intent.ACTION_VIEW)", "val pending = PendingIntent.getActivity(", "    context,", "    0,", "    intent,", "    PendingIntent.FLAG_MUTABLE", ")"]],
    ["app/src/main/java/com/acme/Sync.java", ["PendingIntent p = PendingIntent.getService(this, 2, new Intent(\"com.acme.SYNC\"), PendingIntent.FLAG_MUTABLE);"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testMutablePendingIntentSkipsExplicitAndImmutableIntents(): void {
  const cases: Array<[string, string[]]> = [
    // Explicit Intents, by class or by a later `setClass` or `setPackage`.
    ["app/src/main/kotlin/Reply.kt", ["val intent = Intent(this, ReplyReceiver::class.java)", "val pending = PendingIntent.getBroadcast(this, 0, intent, PendingIntent.FLAG_MUTABLE)"]],
    ["app/src/main/java/Reply.java", ["Intent intent = new Intent();", "intent.setPackage(getPackageName());", "PendingIntent p = PendingIntent.getActivity(this, 0, intent, PendingIntent.FLAG_MUTABLE);"]],
    ["app/src/main/java/Open.java", ["PendingIntent p = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_MUTABLE);"]],
    // Immutable PendingIntents, and Intents defined out of sight.
    ["app/src/main/kotlin/Open.kt", ["val pending = PendingIntent.getActivity(context, 0, Intent(), PendingIntent.FLAG_IMMUTABLE)"]],
    ["app/src/main/kotlin/Open.kt", ["val pending = PendingIntent.getActivity(context, 0, buildIntent(), PendingIntent.FLAG_MUTABLE)"]],
    ["app/src/main/java/Open.java", ["// PendingIntent.getActivity(this, 0, new Intent(), PendingIntent.FLAG_MUTABLE);"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testMutablePendingIntentSkipsTestsAndCanBeDisabled(): void {
  const lines = ["val pending = PendingIntent.getBroadcast(context, 1, Intent(), PendingIntent.FLAG_MUTABLE)"];
  assert.deepEqual(findings([added("app/src/androidTest/kotlin/AlarmTest.kt", lines)]), []);
  assert.deepEqual(findings([added("samples/app/src/main/kotlin/Alarm.kt", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { mutablePendingIntent: { enabled: false } } });
  assert.deepEqual(findings([added("app/src/main/kotlin/Alarm.kt", lines)], config), []);
}
