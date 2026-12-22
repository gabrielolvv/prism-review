import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { defaultCredentialsRule } from "../../src/rules/default-credentials.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return defaultCredentialsRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testDefaultCredentialsReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("deploy/docker-compose.yml", ["services:", "  grafana:", "    environment:", "      - GF_SECURITY_ADMIN_PASSWORD=admin", "  minio:", "    environment:", "      MINIO_ROOT_PASSWORD: minioadmin"])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Service deployed with its default password");
  assert.deepEqual(finding?.lines, [4, 7]);
  assert.equal(
    finding?.message,
    "Lines 4, 7 set Grafana and MinIO to the default password they ship with, which attackers and scanners try first. Anyone who reaches the service logs in as its administrator, and from its console can read the data, change the configuration, and often run code."
  );

  const [database] = findings([added("k8s/postgres.yaml", ["        env:", "          - name: POSTGRES_PASSWORD", "            value: postgres"])]);
  assert.equal(database?.severity, "warning");
  assert.match(database?.message ?? "", /sets Postgres to the default password it ships with/);
}

export function testDefaultCredentialsReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    ["docker-compose.prod.yml", ["      RABBITMQ_DEFAULT_PASS: \"guest\""]],
    ["k8s/keycloak.yaml", ["            - name: KC_BOOTSTRAP_ADMIN_PASSWORD", "              value: \"admin\""]],
    ["charts/monitoring/values.yaml", ["grafana:", "  adminPassword: admin"]],
    ["charts/storage/values.yaml", ["minio:", "  rootPassword: minioadmin"]],
    ["infra/.env", ["PGADMIN_DEFAULT_PASSWORD=admin"]],
    [".env.production", ["MINIO_ROOT_PASSWORD=minioadmin"]],
    ["stack/docker-compose.yml", ["      - NEO4J_AUTH=neo4j/password"]],
    ["infra/ecs.tf", ["        { name = \"MYSQL_ROOT_PASSWORD\", value = \"root\" },"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testDefaultCredentialsSkipsRealAndReferencedPasswords(): void {
  const cases: Array<[string, string[]]> = [
    ["deploy/docker-compose.yml", ["      - GF_SECURITY_ADMIN_PASSWORD=${GRAFANA_PASSWORD}", "      MINIO_ROOT_PASSWORD: Zq9vX2pL7wR4kT8m"]],
    ["k8s/postgres.yaml", ["          - name: POSTGRES_PASSWORD", "            valueFrom:", "              secretKeyRef: { name: pg, key: password }"]],
    // Short Helm names count only for their chart.
    ["charts/app/values.yaml", ["auth:", "  adminPassword: admin"]],
    ["deploy/docker-compose.yml", ["      # GF_SECURITY_ADMIN_PASSWORD=admin"]],
    // A Compose file outside a deployment path, most often a developer's local stack.
    ["docker-compose.yml", ["      - GF_SECURITY_ADMIN_PASSWORD=admin"]],
    ["src/main/docker/keycloak.yml", ["services:", "  keycloak:", "    environment:", "      - KEYCLOAK_ADMIN_PASSWORD=admin"]],
    ["monitoring.yml", ["services:", "  grafana:", "    environment:", "      - GF_SECURITY_ADMIN_PASSWORD=admin"]],
    [".env", ["MINIO_ROOT_PASSWORD=minioadmin"]],
    [".circleci/config.yml", ["          MYSQL_ROOT_PASSWORD: root"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testDefaultCredentialsSkipsDevelopmentAndCanBeDisabled(): void {
  const lines = ["      - GF_SECURITY_ADMIN_PASSWORD=admin"];
  for (const path of ["docker-compose.dev.yml", "docker-compose.override.yml", "local/docker-compose.yml", ".env.example", "examples/monitoring/docker-compose.yml", ".github/workflows/ci.yml", "test/docker-compose.yml"]) {
    assert.deepEqual(findings([added(path, lines)]), [], path);
  }

  const config = prismConfigSchema.parse({ rules: { defaultCredentials: { enabled: false } } });
  assert.deepEqual(findings([added("deploy/docker-compose.yml", lines)], config), []);
}
