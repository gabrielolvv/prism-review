import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

// SNMP agent configs, network device configs, and the playbooks, scripts, and images that write them.
const configFile =
  /\.(?:conf|cfg|j2|tpl|txt|ios|cisco|ya?ml|sh|bash)$|(?:^|\/)(?:snmpd\.conf[^/]*|Dockerfile[^/]*|Containerfile|[^/]*\.dockerfile)$/i;
// Tests, examples, labs, mocks, manual pages, and exploit and pentest collections, which quote these
// settings rather than run them.
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|mocks?|ctf|labs?|vulhub)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?|man|exploits?|exploit-?db|0day[^/]*|red-?team|pentest\w*|payloads?)\//i;
// Lines that look for the setting, such as Ansible's `lineinfile` `regexp:` or a `grep`.
const lookup = /^\s*-?\s*regexp\s*:|\bgrep\b/;
const commentLine = /^\s*(?:#|!|\/\/|;)/;

// Community strings every scanner tries first.
const defaultCommunity = "(public|private|community|secret|admin|manager|cisco|snmp|default|monitor|read|write)";
// net-snmp's `rwcommunity private` and `rocommunity public`, with an optional source, also written by
// `echo` or a playbook's `lineinfile`.
const netSnmp = new RegExp(`(?:^|[\\s"'>])(rw|ro)community6?\\s+${defaultCommunity}\\b(?:\\s+([^\\s"'#]+))?`, "i");
// net-snmp's older `com2sec NAME SOURCE COMMUNITY`.
const com2sec = new RegExp(`(?:^|[\\s"'>])com2sec6?\\s+\\S+\\s+(\\S+)\\s+${defaultCommunity}\\b`, "i");
// Cisco IOS and similar: `snmp-server community public RO`, optionally followed by an access list.
const ios = new RegExp(`(?:^|[\\s"'>-])snmp-server\\s+community\\s+${defaultCommunity}\\s+(RO|RW)\\b(?:\\s+(\\S+))?`, "i");
// Sources that mean anyone.
const anySource = /^(?:default|0\.0\.0\.0(?:\/0)?|::(?:\/0)?|any|\*)$/i;

type Found = { line: number; write: boolean; community: string };

function communities(content: string): Found | undefined {
  const agent = netSnmp.exec(content);
  if (agent !== null) {
    const source = agent[3];
    if (source !== undefined && !anySource.test(source) && !source.startsWith("-")) {
      return undefined;
    }
    return { line: 0, write: agent[1]?.toLowerCase() === "rw", community: agent[2] ?? "" };
  }
  const mapped = com2sec.exec(content);
  if (mapped !== null) {
    return anySource.test(mapped[1] ?? "") ? { line: 0, write: false, community: mapped[2] ?? "" } : undefined;
  }
  const device = ios.exec(content);
  if (device !== null) {
    const write = device[2]?.toUpperCase() === "RW";
    // An access list after the mode limits who can use it, which still leaves a guessable string.
    if (device[3] !== undefined && !write) {
      return undefined;
    }
    return { line: 0, write, community: device[1] ?? "" };
  }
  return undefined;
}

export const defaultSnmpCommunityRule: Rule = {
  id: "default-snmp-community",
  description:
    "Flags SNMP agents and network devices set up with a default community string, such as `public` or `private`, in net-snmp's `rocommunity`, `rwcommunity`, and `com2sec`, and in `snmp-server community`, high when it allows writes.",
  run({ files, config }) {
    if (!config.rules.defaultSnmpCommunity.enabled) {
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

      const found: Found[] = [];
      for (const { line, content, added } of patchLines(file.patch)) {
        if (!added || commentLine.test(content) || lookup.test(content)) {
          continue;
        }
        const result = communities(content);
        if (result !== undefined) {
          found.push({ ...result, line });
        }
      }
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const write = found.some((entry) => entry.write);
      const unique = [...new Set(found.map(({ community }) => `\`${community.toLowerCase()}\``))];
      const names = `${unique.length > 1 ? "communities" : "community"} ${unique.join(" and ")}`;
      return [
        {
          ruleId: "default-snmp-community",
          title: "Default SNMP community string",
          severity: write ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "set up" : "sets up"} SNMP with the ${names}, which scanners try first. SNMP v1 and v2c use the community as their only password and send it in clear text, so anyone who can reach the agent can ${write ? "change the device's settings, such as its routes, interfaces, and configuration, as well as read" : "read"} its interfaces, routes, processes, installed software, and often user names.`,
          recommendation:
            "Use SNMPv3 with a user, `authPriv`, SHA authentication, and AES encryption instead of communities. If you must keep v2c, use a long random community kept in a secret store, allow reads only, and limit it to your monitoring hosts with a source address or an access list."
        }
      ];
    });
  }
};
