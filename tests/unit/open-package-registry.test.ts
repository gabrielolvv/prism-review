import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { openPackageRegistryRule } from "../../src/rules/open-package-registry.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return openPackageRegistryRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const registry = ["services:", "  registry:", "    image: registry:2", "    ports:", "      - \"5000:5000\"", "    volumes:", "      - registry-data:/var/lib/registry"];

export function testOpenPackageRegistryReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("deploy/registry/docker-compose.yml", registry)]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Package registry anyone can publish to");
  assert.deepEqual(finding?.lines, [3]);
  assert.equal(
    finding?.message,
    "In line 3, the change runs Docker's registry without `REGISTRY_AUTH`, so anyone can push images. Whoever reaches it can replace an image, package, or chart your builds and clusters pull with their own, which then runs with their access."
  );
}

export function testOpenPackageRegistryReadsEachRegistry(): void {
  const cases: Array<[string, string[]]> = [
    ["k8s/registry.yaml", ["kind: Deployment", "      containers:", "        - name: registry", "          image: registry:2.8.3"]],
    ["infra/verdaccio/config.yaml", ["storage: /verdaccio/storage", "packages:", "  '**':", "    access: $all", "    publish: $all"]],
    ["deploy/pypi.sh", ["pypi-server run -p 8080 -a . -P . /data/packages"]],
    ["deploy/pypi/docker-compose.yml", ["services:", "  pypi:", "    image: pypiserver/pypiserver", "    command:", "      - run", "      - -a", "      - .", "      - -P", "      - ."]],
    ["deploy/charts/docker-compose.yml", ["services:", "  charts:", "    image: ghcr.io/helm/chartmuseum:v0.16.2", "    environment:", "      STORAGE: local"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testOpenPackageRegistrySkipsProtectedRegistries(): void {
  const cases: Array<[string, string[]]> = [
    ["deploy/registry/docker-compose.yml", [...registry, "    environment:", "      REGISTRY_AUTH: htpasswd", "      REGISTRY_AUTH_HTPASSWD_PATH: /auth/htpasswd"]],
    // A pull-through cache only mirrors another registry.
    ["deploy/mirror/docker-compose.yml", [...registry, "    environment:", "      REGISTRY_PROXY_REMOTEURL: https://registry-1.docker.io"]],
    ["infra/verdaccio/config.yaml", ["packages:", "  '**':", "    access: $all", "    publish: $authenticated"]],
    ["deploy/pypi.sh", ["pypi-server run -p 8080 -P /data/htpasswd -a update,download /data/packages"]],
    ["deploy/charts/docker-compose.yml", ["services:", "  charts:", "    image: ghcr.io/helm/chartmuseum:v0.16.2", "    environment:", "      BASIC_AUTH_USER: ops", "      BASIC_AUTH_PASS: ${CHARTS_PASSWORD}"]],
    // Images that only name the registry as a hostname, and comments.
    ["k8s/app.yaml", ["kind: Deployment", "          image: registry.acme.io/app:1.2.3"]],
    ["deploy/registry/docker-compose.yml", ["    # image: registry:2"]],
    // Verdaccio run to test publishing in a monorepo, and the ChartMuseum chart's default values.
    [".verdaccio/config.yml", ["packages:", "  '**':", "    access: $all", "    publish: $all"]],
    ["charts/chartmuseum/values.yaml", ["image:", "  repository: ghcr.io/helm/chartmuseum"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testOpenPackageRegistrySkipsLocalStacksAndCanBeDisabled(): void {
  for (const path of ["docker-compose.yml", "docker-compose.dev.yml", "examples/registry/docker-compose.yml", ".github/workflows/ci.yml"]) {
    assert.deepEqual(findings([added(path, registry)]), [], path);
  }

  const config = prismConfigSchema.parse({ rules: { openPackageRegistry: { enabled: false } } });
  assert.deepEqual(findings([added("deploy/registry/docker-compose.yml", registry)], config), []);
}
