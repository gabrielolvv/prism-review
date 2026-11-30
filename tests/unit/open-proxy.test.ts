import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { openProxyRule } from "../../src/rules/open-proxy.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return openProxyRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testOpenProxyReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("apache/proxy.conf", ["<VirtualHost *:8080>", "  ProxyRequests On", "  ProxyVia On", "  <Proxy \"*\">", "    Require all granted", "  </Proxy>", "</VirtualHost>"])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Open forward proxy");
  assert.deepEqual(finding?.lines, [2]);
  assert.equal(
    finding?.message,
    "Line 2 runs Apache as a forward proxy that any client can use. Anyone who reaches it can send traffic through the server, to the internet under its address and to internal services and cloud metadata that only the server can reach."
  );
}

export function testOpenProxyReadsEachServer(): void {
  const cases: Array<[string, string[]]> = [
    ["httpd.conf", ["LoadModule proxy_module modules/mod_proxy.so", "ProxyRequests On"]],
    ["squid/squid.conf", ["http_port 3128", "http_access allow all"]],
    ["deploy/squid-configmap.yaml", ["data:", "  squid.conf: |", "    http_port 0.0.0.0:3128", "    http_access allow all"]],
    ["nginx/forward-proxy.conf", ["server {", "  listen 8888;", "  resolver 8.8.8.8;", "  location / {", "    proxy_pass $scheme://$http_host$request_uri;", "  }", "}"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testOpenProxySkipsRestrictedProxies(): void {
  const cases: Array<[string, string[]]> = [
    // Apache limited to some clients, and reverse proxies without ProxyRequests.
    ["apache/proxy.conf", ["ProxyRequests On", "<Proxy \"*\">", "  Require ip 10.0.0.0/8", "</Proxy>"]],
    ["apache/proxy.conf", ["ProxyRequests On", "<Proxy *>", "  Order deny,allow", "  Deny from all", "  Allow from 192.168.1.0/24", "</Proxy>"]],
    ["apache/site.conf", ["ProxyRequests Off", "ProxyPass / http://app:8080/"]],
    // Squid on the machine itself, or with an earlier `deny all`.
    ["squid.conf", ["http_port 127.0.0.1:3128", "http_access allow all"]],
    ["squid.conf", ["acl localnet src 10.0.0.0/8", "http_access allow localnet", "http_access deny all", "http_access allow all"]],
    // nginx reverse proxies, and forward proxies limited to some clients.
    ["nginx.conf", ["location / {", "  proxy_pass http://backend;", "}"]],
    ["nginx.conf", ["resolver 1.1.1.1;", "allow 10.0.0.0/8;", "deny all;", "proxy_pass $scheme://$http_host$request_uri;"]],
    // Squid lines that add ACLs, which must all match, and comments.
    ["squid.conf", ["http_port 3128", "http_access allow all allowed_ips"]],
    ["squid.conf", ["# http_access allow all"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testOpenProxySkipsTestsAndCanBeDisabled(): void {
  const lines = ["http_port 3128", "http_access allow all"];
  assert.deepEqual(findings([added("tests/integration/squid.conf", lines)]), []);
  assert.deepEqual(findings([added(".devcontainer/squid.conf", lines)]), []);
  assert.deepEqual(findings([added("vendor/laminas/laminas-http/.laminas-ci/proxy.conf", lines)]), []);
  assert.deepEqual(findings([added("docs/proxy.md", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { openProxy: { enabled: false } } });
  assert.deepEqual(findings([added("squid.conf", lines)], config), []);
}
