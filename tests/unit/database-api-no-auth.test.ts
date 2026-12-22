import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { databaseApiNoAuthRule } from "../../src/rules/database-api-no-auth.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return databaseApiNoAuthRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const hasura = [
  "services:",
  "  graphql-engine:",
  "    image: hasura/graphql-engine:v2.40.0",
  "    ports:",
  "      - \"8080:8080\"",
  "    environment:",
  "      HASURA_GRAPHQL_DATABASE_URL: postgres://app:${PG_PASSWORD}@postgres:5432/app",
  "      HASURA_GRAPHQL_ENABLE_CONSOLE: \"true\""
];

export function testDatabaseApiNoAuthReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("deploy/docker-compose.yml", hasura)]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Database API or console without a login");
  assert.deepEqual(finding?.lines, [3]);
  assert.equal(
    finding?.message,
    "In line 3, the change runs Hasura without `HASURA_GRAPHQL_ADMIN_SECRET`, so every request is treated as its admin. Anyone who reaches it can read, change, and delete the database's data, and often run SQL or change its schema."
  );
}

export function testDatabaseApiNoAuthReadsEachService(): void {
  const cases: Array<[string, string[]]> = [
    ["k8s/hasura.yaml", ["kind: Deployment", "        env:", "          - name: HASURA_GRAPHQL_DATABASE_URL", "            valueFrom: { secretKeyRef: { name: pg, key: url } }"]],
    ["deploy/postgrest.yml", ["      PGRST_DB_ANON_ROLE: postgres"]],
    ["infra/postgrest.conf", ["db-anon-role = \"postgres\""]],
    ["deploy/mongo.yml", ["      ME_CONFIG_BASICAUTH: \"false\""]],
    ["deploy/pgweb.yml", ["services:", "  pgweb:", "    image: sosedoff/pgweb", "    environment:", "      PGWEB_DATABASE_URL: postgres://app:${PG_PASSWORD}@db/app"]],
    ["docker/phpmyadmin/config.user.inc.php", ["$cfg['Servers'][$i]['AllowNoPassword'] = true;"]],
    ["deploy/phpmyadmin.yml", ["      - PMA_ARBITRARY=1"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
  const [phpMyAdmin] = findings([added("docker/phpmyadmin/config.user.inc.php", ["$cfg['Servers'][$i]['AllowNoPassword'] = true;"])]);
  assert.equal(phpMyAdmin?.severity, "warning");
}

export function testDatabaseApiNoAuthSkipsProtectedServices(): void {
  const cases: Array<[string, string[]]> = [
    ["deploy/docker-compose.yml", [...hasura, "      HASURA_GRAPHQL_ADMIN_SECRET: ${HASURA_ADMIN_SECRET}"]],
    ["deploy/postgrest.yml", ["      PGRST_DB_ANON_ROLE: web_anon"]],
    ["deploy/mongo.yml", ["      ME_CONFIG_BASICAUTH_USERNAME: ops", "      ME_CONFIG_BASICAUTH_PASSWORD: ${MONGO_EXPRESS_PASSWORD}"]],
    ["deploy/pgweb.yml", ["    image: sosedoff/pgweb", "    command: [\"pgweb\", \"--auth-user\", \"ops\", \"--url\", \"$DATABASE_URL\"]"]],
    ["deploy/mongo.yml", ["      # ME_CONFIG_BASICAUTH: \"false\""]],
    // Hasura's metadata, lists that name the image, and a Dockerfile, whose settings come at run time.
    ["hasura/metadata/databases/databases.yaml", ["      database_url:", "        from_env: HASURA_GRAPHQL_DATABASE_URL"]],
    ["data/trending.yaml", ["- name: hasura/graphql-engine"]],
    ["Dockerfile", ["FROM hasura/graphql-engine:v2.40.0"]],
    ["deploy/vendor/phpmyadmin/config.inc.php", ["$cfg['Servers'][$i]['AllowNoPassword'] = true;"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testDatabaseApiNoAuthSkipsLocalStacksAndCanBeDisabled(): void {
  // A repository's root Compose file, development setups, examples, and tests.
  for (const path of ["docker-compose.yml", "docker-compose.dev.yml", "examples/hasura/docker-compose.yml", "test/docker-compose.yml"]) {
    assert.deepEqual(findings([added(path, hasura)]), [], path);
  }

  const config = prismConfigSchema.parse({ rules: { databaseApiNoAuth: { enabled: false } } });
  assert.deepEqual(findings([added("deploy/docker-compose.yml", hasura)], config), []);
}
