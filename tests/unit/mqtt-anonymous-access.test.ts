import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { mqttAnonymousAccessRule } from "../../src/rules/mqtt-anonymous-access.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return mqttAnonymousAccessRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testMqttAnonymousAccessReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("mosquitto/config/mosquitto.conf", ["persistence true", "listener 1883", "allow_anonymous true", "", "listener 9001", "protocol websockets"])]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "MQTT broker open to anonymous clients");
  assert.deepEqual(finding?.lines, [3]);
  assert.equal(
    finding?.message,
    "Line 3 lets MQTT clients connect to the broker without a username or password. Anyone who can reach its port can subscribe to every topic the broker's ACL leaves open, reading device data and messages, and publish to them, sending commands to the devices and services that trust the broker. This file also listens on every interface or publishes an MQTT port."
  );

  const [warning] = findings([added("broker/mosquitto.conf", ["allow_anonymous true", "persistence true"])]);
  assert.equal(warning?.severity, "warning");
  assert.doesNotMatch(warning?.message ?? "", /every interface/);
}

export function testMqttAnonymousAccessReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    ["deploy/mosquitto-configmap.yaml", ["data:", "  mosquitto.conf: |", "    listener 1883", "    allow_anonymous true"]],
    ["docker/entrypoint.sh", ["echo \"allow_anonymous true\" >> /mosquitto/config/mosquitto.conf"]],
    ["infra/broker.tf", ["  content = \"listener 1883\\nallow_anonymous true\\n\""]],
    ["emqx/etc/emqx.conf", ["allow_anonymous = true"]],
    ["vernemq/vernemq.conf", ["allow_anonymous = on"]],
    ["rabbitmq/rabbitmq.conf", ["mqtt.allow_anonymous = true"]],
    ["docker-compose.yml", ["services:", "  emqx:", "    environment:", "      - EMQX_ALLOW_ANONYMOUS=true", "    ports:", "      - \"1883:1883\""]],
    ["docker-compose.yml", ["    environment:", "      DOCKER_VERNEMQ_ALLOW_ANONYMOUS: \"on\""]],
    ["k8s/emqx.yaml", ["        env:", "          - name: EMQX_ALLOW_ANONYMOUS", "            value: \"true\""]],
    ["scripts/setup.sh", ["sudo sed -i \"s/#allow_anonymous false/allow_anonymous true/g\" ./config/mosquitto.conf"]],
    ["emqx/etc/emqx.conf", ["listener.tcp.external.allow_anonymous = true"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
  const [published] = findings([added("docker-compose.yml", ["      - EMQX_ALLOW_ANONYMOUS=true", "    ports:", "      - \"1883:1883\""])]);
  assert.equal(published?.severity, "high");
}

export function testMqttAnonymousAccessSkipsLocalAndAuthenticatedBrokers(): void {
  const cases: Array<[string, string[]]> = [
    ["mosquitto/mosquitto.conf", ["listener 1883", "allow_anonymous false", "password_file /mosquitto/config/passwd"]],
    ["mosquitto/mosquitto.conf", ["listener 1883 127.0.0.1", "allow_anonymous true"]],
    ["mosquitto/mosquitto.conf", ["# allow_anonymous true"]],
    ["docker-compose.yml", ["      - EMQX_ALLOW_ANONYMOUS=false"]],
    // Other protocols, and EMQX's internal zone, which listens on `127.0.0.1`.
    ["rabbitmq/rabbitmq.conf", ["stomp.allow_anonymous = true"]],
    ["emqx/etc/emqx.conf", ["zone.internal.allow_anonymous = true"]],
    // Messages that mention the setting.
    ["scripts/check.sh", ["  fail \"allow_anonymous true is not allowed in production ($CONFIG)\""]],
    ["scripts/check.sh", ["note \"  ** WARNING: allow_anonymous true - no MQTT authentication. **\""]],
    // Scripts that turn it off or check for it.
    ["scripts/harden.sh", ["sed -i 's/allow_anonymous true/allow_anonymous false/g' \"$CONF_FILE\""]],
    ["scripts/check.sh", ["if grep -q \"allow_anonymous true\" /etc/mosquitto/conf.d/app.conf; then"]],
    // `allow_anonymous = true` outside a broker's config is another program's setting.
    ["config/app.conf", ["allow_anonymous = true"]],
    ["src/settings.py", ["ALLOW_ANONYMOUS = True"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testMqttAnonymousAccessSkipsTestsAndCanBeDisabled(): void {
  const lines = ["listener 1883", "allow_anonymous true"];
  assert.deepEqual(findings([added("test/mosquitto.conf", lines)]), []);
  assert.deepEqual(findings([added("examples/mqtt/mosquitto.conf", lines)]), []);
  assert.deepEqual(findings([added(".devcontainer/mosquitto.conf", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { mqttAnonymousAccess: { enabled: false } } });
  assert.deepEqual(findings([added("mosquitto/mosquitto.conf", lines)], config), []);
}
