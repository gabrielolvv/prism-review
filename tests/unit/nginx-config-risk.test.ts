import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { nginxConfigRiskRule } from "../../src/rules/nginx-config-risk.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return nginxConfigRiskRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const server = (...body: string[]) => ["server {", "  listen 80;", ...body.map((line) => `  ${line}`), "}"];

export function testNginxConfigRiskReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("deploy/nginx/site.conf", server("location /static {", "  alias /srv/app/static/;", "}", "location / {", "  return 302 https://$host$uri;", "}"))
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Risky nginx configuration");
  assert.deepEqual(finding?.lines, [4, 7]);
  assert.equal(
    finding?.message,
    "In lines 4, 7, the configuration serves an `alias` that ends in a slash under a location that does not, so a request such as `/static../` reads the folder above it and puts `$uri`, which nginx decodes, in a redirect or header, so an encoded line break in the path can add headers to the response."
  );
}

export function testNginxConfigRiskReadsEachRisk(): void {
  const cases: Array<[string, string[], "high" | "warning"]> = [
    ["nginx.conf", server("location ^~ /media {", "  alias /var/www/media/;", "}"), "high"],
    ["conf.d/proxy.conf", server("location /fetch {", "  proxy_pass http://$arg_host;", "}"), "high"],
    ["conf.d/proxy.conf", server("location /api {", "  proxy_pass $http_x_backend;", "}"), "high"],
    ["sites-available/app", server("rewrite ^ https://example.com$uri permanent;"), "warning"],
    ["k8s/nginx-configmap.yaml", ["data:", "  default.conf: |", "    server {", "      add_header X-Path $uri;", "    }"], "warning"]
  ];
  for (const [path, lines, severity] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.equal(result[0]?.severity, severity, `${path}: ${lines.join(" | ")}`);
  }
}

export function testNginxConfigRiskSkipsSafeSettings(): void {
  const cases: Array<[string, string[]]> = [
    // Location and alias that both end with a slash, or both without.
    ["nginx.conf", server("location /static/ {", "  alias /srv/app/static/;", "}")],
    ["nginx.conf", server("location /static {", "  alias /srv/app/static;", "}")],
    ["nginx.conf", server("location ~ ^/download/(.*)$ {", "  alias /srv/files/$1;", "}")],
    ["nginx.conf", server("location /protected_media {", "  internal;", "  alias /srv/media/;", "}")],
    // Fixed upstreams, `$request_uri`, and comments.
    ["nginx.conf", server("location / {", "  proxy_pass http://backend:8080;", "  proxy_set_header Host $host;", "}")],
    ["nginx.conf", server("return 301 https://$host$request_uri;")],
    ["nginx.conf", server("# return 302 https://$host$uri;")],
    ["nginx.conf", server("try_files $uri $uri/ /index.html;")]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testNginxConfigRiskSkipsTestsAndCanBeDisabled(): void {
  const lines = server("location /static {", "  alias /srv/app/static/;", "}");
  assert.deepEqual(findings([added("test/fixtures/nginx.conf", lines)]), []);
  assert.deepEqual(findings([added("docs/nginx.conf", lines)]), []);
  assert.deepEqual(findings([added("src/app.py", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { nginxConfigRisk: { enabled: false } } });
  assert.deepEqual(findings([added("nginx.conf", lines)], config), []);
}
