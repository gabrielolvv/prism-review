import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

// Broker configs, and the scripts, container files, manifests, and Terraform that write them or set
// a broker's environment.
const configFile =
  /\.(?:conf|cfg|ya?ml|env|sh|bash|toml|ini|tf|tpl|j2|service)$|(?:^|\/)(?:Dockerfile[^/]*|Containerfile|[^/]*\.dockerfile|\.env[^/]*|entrypoint[^/]*)$/i;
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|local|dev|devcontainer)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?|\.devcontainer)\//i;
const commentLine = /^\s*(?:#|\/\/|;|%)/;

// Mosquitto's `allow_anonymous true`, as a config line, in a script that writes one, or in a string,
// ending there rather than going on as a sentence in a message.
const mosquitto = /(?:^|[\s"'>]|\\n)allow_anonymous\s+true\s*(?:$|["'`\\#;)|>])/;
// `allow_anonymous = true` in EMQX 4's `emqx.conf`, also for its external zone and listeners, `= on`
// in VerneMQ's `vernemq.conf`, and the RabbitMQ MQTT plugin's `mqtt.allow_anonymous = true`. Other
// prefixes are other protocols, such as RabbitMQ's STOMP, or EMQX's internal zone on `127.0.0.1`.
const keyValue = /(?:^|[\s"'])(mqtt\.|zone\.external\.|listener\.[\w.]+\.)?allow_anonymous\s*=\s*["']?(?:true|on)\b/;
const brokerPath = /mqtt|emqx|vernemq|mosquitto|rabbit/i;
// The brokers' container settings, as `NAME=value`, `NAME: value`, or a Kubernetes `env` entry.
const brokerVariable = /\b(?:EMQX_ALLOW_ANONYMOUS|EMQX_MQTT__ALLOW_ANONYMOUS|DOCKER_VERNEMQ_ALLOW_ANONYMOUS|MOSQUITTO_ALLOW_ANONYMOUS)\b/;
const variableValue = /\b(?:EMQX_ALLOW_ANONYMOUS|EMQX_MQTT__ALLOW_ANONYMOUS|DOCKER_VERNEMQ_ALLOW_ANONYMOUS|MOSQUITTO_ALLOW_ANONYMOUS)["']?\s*[:=]\s*["']?(?:true|on)\b/;
const envName = /^\s*-?\s*name:\s*["']?(?:EMQX_ALLOW_ANONYMOUS|EMQX_MQTT__ALLOW_ANONYMOUS|DOCKER_VERNEMQ_ALLOW_ANONYMOUS|MOSQUITTO_ALLOW_ANONYMOUS)["']?\s*$/;
const envValue = /^\s*value:\s*["']?(?:true|on)["']?\s*$/;

// A Mosquitto listener on every interface: `listener 1883`, or with `0.0.0.0` or `::`.
const openListener = /(?:^|[\s"'>]|\\n)listener\s+\d+(?:\s+(?:0\.0\.0\.0|::))?\s*(?:["']|\\n|$)/m;
const localListener = /(?:^|[\s"'>]|\\n)(?:listener\s+\d+\s+(?:127\.0\.0\.1|localhost|::1)\b|bind_address\s+(?:127\.0\.0\.1|localhost|::1)\b)/m;
// An MQTT port published from a container, such as `1883:1883`.
const publishedPort = /["'\s-](?:\d{1,3}(?:\.\d{1,3}){3}:)?(?:1883|8883|8083|8084|9001)\s*:\s*(?:1883|8883|8083|8084|9001)\b/;

// `grep` checks for the setting rather than set it.
const grepCheck = /\bgrep\b/;
// `sed` substitutions, whose replacement is the text the file ends up with.
const sedSubstitution = /\bs([\/|#,])((?:\\.|(?!\1)[^\\])*)\1((?:\\.|(?!\1)[^\\])*)\1/g;

// The text a line writes: for `sed`, only the replacements, so `s/allow_anonymous true/.../` turning
// the setting off does not count.
function written(content: string): string {
  if (!/\bsed\b/.test(content) || content.length > 2000) {
    return content;
  }
  return [...content.matchAll(sedSubstitution)].map((match) => ` ${match[3] ?? ""}`).join("\n");
}

function anonymousLines(path: string, lines: PatchLine[]): number[] {
  const found: number[] = [];
  lines.forEach(({ line, content: raw, added }, index) => {
    if (!added || commentLine.test(raw) || grepCheck.test(raw)) {
      return;
    }
    const content = written(raw);
    const keyValueMatch = keyValue.exec(content);
    if (
      mosquitto.test(content) ||
      (keyValueMatch !== null && (keyValueMatch[1] !== undefined || brokerPath.test(path))) ||
      (brokerVariable.test(content) && variableValue.test(content))
    ) {
      found.push(line);
      return;
    }
    if (envValue.test(content) && lines.slice(Math.max(0, index - 2), index).some((earlier) => envName.test(earlier.content))) {
      found.push(line);
    }
  });
  return found;
}

export const mqttAnonymousAccessRule: Rule = {
  id: "mqtt-anonymous-access",
  description:
    "Flags MQTT brokers that let clients connect without a login: Mosquitto's `allow_anonymous true`, EMQX's and VerneMQ's `allow_anonymous` settings and container variables, and RabbitMQ's `mqtt.allow_anonymous`.",
  run({ files, config }) {
    if (!config.rules.mqttAnonymousAccess.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !configFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const found = anonymousLines(file.path, lines);
      if (found.length === 0) {
        return [];
      }

      const text = lines.map(({ content }) => content).join("\n");
      // A broker that only listens on the machine itself.
      if (localListener.test(text) && !openListener.test(text) && !publishedPort.test(text)) {
        return [];
      }
      const exposed = openListener.test(text) || publishedPort.test(text);
      const lineNumbers = [...new Set(found)].sort((left, right) => left - right);
      const { text: where, plural } = describeLines(lineNumbers);
      return [
        {
          ruleId: "mqtt-anonymous-access",
          title: "MQTT broker open to anonymous clients",
          severity: exposed ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${where} ${plural ? "let" : "lets"} MQTT clients connect to the broker without a username or password. Anyone who can reach its port can subscribe to every topic the broker's ACL leaves open, reading device data and messages, and publish to them, sending commands to the devices and services that trust the broker${exposed ? ". This file also listens on every interface or publishes an MQTT port" : ""}.`,
          recommendation:
            "Set `allow_anonymous false` and give each client its own login, with Mosquitto's `password_file` or client certificates over TLS, and limit each to its topics with an ACL. On EMQX, VerneMQ, and RabbitMQ, turn anonymous access off and use their authentication and authorization. Keep a broker that must stay open on `127.0.0.1` or a private network."
        }
      ];
    });
  }
};
