import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { defaultSnmpCommunityRule } from "../../src/rules/default-snmp-community.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return defaultSnmpCommunityRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testDefaultSnmpCommunityReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("roles/snmp/templates/snmpd.conf.j2", ["agentAddress udp:161", "rocommunity public", "rwcommunity private"])]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Default SNMP community string");
  assert.deepEqual(finding?.lines, [2, 3]);
  assert.equal(
    finding?.message,
    "Lines 2, 3 set up SNMP with the communities `public` and `private`, which scanners try first. SNMP v1 and v2c use the community as their only password and send it in clear text, so anyone who can reach the agent can change the device's settings, such as its routes, interfaces, and configuration, as well as read its interfaces, routes, processes, installed software, and often user names."
  );

  const [readOnly] = findings([added("snmp/snmpd.conf", ["rocommunity public default -V systemonly"])]);
  assert.equal(readOnly?.severity, "warning");
}

export function testDefaultSnmpCommunityReadsEachForm(): void {
  const cases: Array<[string, string[], "high" | "warning"]> = [
    ["snmp/snmpd.conf", ["com2sec notConfigUser default public"], "warning"],
    ["docker/snmp/Dockerfile", ["RUN echo 'rwcommunity private 0.0.0.0/0' >> /etc/snmp/snmpd.conf"], "high"],
    ["configs/core-router.cfg", ["snmp-server community public RO", "snmp-server community private RW"], "high"],
    ["playbooks/switches.yml", ["      lines:", "        - snmp-server community public RO"], "warning"],
    ["scripts/setup-snmp.sh", ["echo \"rocommunity public\" | sudo tee -a /etc/snmp/snmpd.conf"], "warning"]
  ];
  for (const [path, lines, severity] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.equal(result[0]?.severity, severity, path);
  }
}

export function testDefaultSnmpCommunitySkipsLimitedAndClientSettings(): void {
  const cases: Array<[string, string[]]> = [
    // Communities limited to a host or subnet, or a read-only one behind an access list.
    ["snmp/snmpd.conf", ["rocommunity public 127.0.0.1", "rocommunity public 10.0.0.0/24"]],
    ["snmp/snmpd.conf", ["com2sec local localhost public"]],
    ["configs/switch.cfg", ["snmp-server community public RO 10"]],
    // Random communities, SNMPv3, and comments.
    ["snmp/snmpd.conf", ["rocommunity Zq9vX2pL7wR4", "createUser monitor SHA \"{{ auth }}\" AES \"{{ priv }}\"", "# rwcommunity private"]],
    ["configs/router.cfg", ["! snmp-server community private RW"]],
    // Playbooks that look for the line to replace it, and exploit collections.
    ["playbooks/snmpd.yml", ["        regexp: 'com2sec notConfigUser  default       public'"]],
    ["exploits/windows/webapps/20063.txt", ["rocommunity public"]],
    // Clients that poll with a community, such as Prometheus's SNMP exporter or Telegraf.
    ["monitoring/snmp.yml", ["auths:", "  public_v2:", "    community: public"]],
    ["telegraf/telegraf.conf", ["  community = \"public\""]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testDefaultSnmpCommunitySkipsTestsAndCanBeDisabled(): void {
  const lines = ["rwcommunity private"];
  assert.deepEqual(findings([added("test/snmpd.conf", lines)]), []);
  assert.deepEqual(findings([added("labs/router/snmpd.conf", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { defaultSnmpCommunity: { enabled: false } } });
  assert.deepEqual(findings([added("snmp/snmpd.conf", lines)], config), []);
}
