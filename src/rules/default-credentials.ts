import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

// Deployment files: Compose, Kubernetes manifests, Helm values, environment files, Terraform, and
// container files.
const deploymentFile = /\.(?:ya?ml|env|tf|tfvars|ini|conf|json)$|(?:^|\/)(?:\.env(?:\.[^/]*)?|Dockerfile[^/]*|[^/]*\.dockerfile)$/i;
// Development and local setups, where the defaults are expected, templates of environment files,
// CI service containers, and tests and examples.
const developmentOrExample =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testing|testdata|fixtures?|examples?|samples?|demos?|local|dev|development|devcontainer|override|sandbox|playground|tutorials?|workshops?|labs?|ci)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?|\.devcontainer|\.github|\.circleci|\.gitlab|\.buildkite|src\/main\/docker)\/|(?:^|\/)(?:\.gitlab-ci\.ya?ml|\.travis\.ya?ml|azure-pipelines[^/]*\.ya?ml|bitbucket-pipelines\.ya?ml|cloudbuild\.ya?ml)$|\.env(?:\.[\w-]+)*\.(?:example|sample|template|tmpl|dist|defaults?)$|\.(?:example|sample|template)\.(?:ya?ml|env)$/i;
const commentLine = /^\s*(?:#|\/\/|;)/;
// Compose files and bare `.env` files are most often a developer's local stack, so they count only
// where the path says they deploy something. Compose files go by other names too, such as
// `keycloak.yml`, so a top-level `services:` without a `kind:` marks one.
const composeFile = /(?:^|\/)[^/]*compose[^/]*\.ya?ml$/i;
const bareEnvFile = /(?:^|\/)\.env$/i;
const composeServices = /^services:\s*$/m;
const kubernetesKind = /^kind:/m;
const deployedPath = /(?:^|[\/_.-])(?:prod|production|deploy\w*|infra\w*|ops|stack|swarm|release|live|hosting|server|servers|vps|k8s|helm)(?:[\/_.-]|$)/i;

type Service = { name: string; admin: boolean; variables: RegExp; defaults: RegExp };

// Each service's password settings, and the values its documentation, image, or chart ships with.
const services: Service[] = [
  { name: "Grafana", admin: true, variables: /^(?:GF_SECURITY_ADMIN_PASSWORD|admin_password|adminPassword)$/, defaults: /^(?:admin|grafana|password|prom-operator)$/i },
  { name: "MinIO", admin: true, variables: /^(?:MINIO_ROOT_PASSWORD|MINIO_SECRET_KEY|rootPassword|secretKey)$/, defaults: /^(?:minioadmin|minio123|minio|password)$/i },
  { name: "RabbitMQ", admin: true, variables: /^(?:RABBITMQ_DEFAULT_PASS|RABBITMQ_PASSWORD|default_pass)$/, defaults: /^(?:guest|rabbitmq|password)$/i },
  { name: "Keycloak", admin: true, variables: /^(?:KEYCLOAK_ADMIN_PASSWORD|KC_BOOTSTRAP_ADMIN_PASSWORD|KEYCLOAK_PASSWORD|KC_ADMIN_PASSWORD)$/, defaults: /^(?:admin|keycloak|password)$/i },
  { name: "pgAdmin", admin: true, variables: /^PGADMIN_DEFAULT_PASSWORD$/, defaults: /^(?:admin|pgadmin|password|root)$/i },
  { name: "Airflow", admin: true, variables: /^(?:_AIRFLOW_WWW_USER_PASSWORD|AIRFLOW_ADMIN_PASSWORD)$/, defaults: /^(?:airflow|admin|password)$/i },
  { name: "Superset", admin: true, variables: /^(?:SUPERSET_ADMIN_PASSWORD|ADMIN_PASSWORD)$/, defaults: /^(?:admin|superset|password)$/i },
  { name: "Elasticsearch", admin: true, variables: /^(?:ELASTIC_PASSWORD|ELASTICSEARCH_PASSWORD)$/, defaults: /^(?:changeme|elastic|password)$/i },
  { name: "Neo4j", admin: true, variables: /^NEO4J_AUTH$/, defaults: /^neo4j\/(?:neo4j|password|test|admin)$/i },
  { name: "Postgres", admin: false, variables: /^(?:POSTGRES_PASSWORD|POSTGRESQL_PASSWORD|postgresPassword)$/, defaults: /^(?:postgres|password|example|root|admin|123456)$/i },
  { name: "MySQL or MariaDB", admin: false, variables: /^(?:MYSQL_ROOT_PASSWORD|MARIADB_ROOT_PASSWORD|MYSQL_PASSWORD|MARIADB_PASSWORD|rootPassword)$/, defaults: /^(?:root|mysql|mariadb|password|example|admin|123456)$/i },
  { name: "MongoDB", admin: false, variables: /^(?:MONGO_INITDB_ROOT_PASSWORD|MONGODB_ROOT_PASSWORD|ME_CONFIG_MONGODB_ADMINPASSWORD)$/, defaults: /^(?:example|password|mongo|mongodb|admin|root)$/i }
];

// `NAME=value`, `NAME: value`, `- NAME=value`, `"NAME": "value"`, and `NAME = "value"`.
const assignment = /^\s*-?\s*["']?([\w.]+)["']?\s*[:=]\s*["']?([^"'\s#,]+)["']?\s*,?\s*(?:#.*)?$/;
// Kubernetes' `- name: NAME` with `value: ...` on the next line.
const envName = /^\s*-?\s*name:\s*["']?(\w+)["']?\s*$/;
const envValue = /^\s*value:\s*["']?([^"'\s#]+)["']?\s*(?:#.*)?$/;
// ECS task definitions and Terraform's `{ name = "NAME", value = "..." }` on one line.
const namedPair = /\bname["']?\s*[:=]\s*["'](\w+)["']\s*,\s*["']?value["']?\s*[:=]\s*["']([^"']+)["']/;
// Short setting names, such as Helm's `adminPassword`, count only in a file about that service, since
// Helm values nest a chart's settings under its name, such as `grafana:` or `minio:`.
const serviceContext: Record<string, Record<string, RegExp>> = {
  adminPassword: { Grafana: /\b(?:grafana|kube-prometheus|prometheus-stack)\b/i },
  admin_password: { Grafana: /\bgrafana\b|\[security\]/i },
  rootPassword: { MinIO: /\bminio\b/i, "MySQL or MariaDB": /\b(?:mysql|mariadb)\b/i },
  secretKey: { MinIO: /\bminio\b/i },
  postgresPassword: { Postgres: /\bpostgres/i },
  default_pass: { RabbitMQ: /\brabbit/i },
  ADMIN_PASSWORD: { Superset: /\bsuperset\b/i }
};

type Found = { line: number; service: Service };

function settings(lines: PatchLine[], path: string): Found[] {
  const text = `${path}\n${lines.map(({ content }) => content).join("\n")}`;
  const found: Found[] = [];
  lines.forEach(({ line, content, added }, index) => {
    if (!added || commentLine.test(content)) {
      return;
    }
    let pair: [string, string] | undefined;
    const envPairValue = envValue.exec(content)?.[1];
    const envPairName = envName.exec(lines[index - 1]?.content ?? "")?.[1];
    const direct = assignment.exec(content);
    const named = namedPair.exec(content);
    if (named !== null) {
      pair = [named[1] ?? "", named[2] ?? ""];
    } else if (envPairValue !== undefined && envPairName !== undefined) {
      pair = [envPairName, envPairValue];
    } else if (direct !== null) {
      pair = [direct[1] ?? "", direct[2] ?? ""];
    }
    if (pair === undefined) {
      return;
    }
    const [name, value] = pair;
    const service = services.find((candidate) => {
      if (!candidate.variables.test(name) || !candidate.defaults.test(value)) {
        return false;
      }
      const contexts = serviceContext[name];
      return contexts === undefined || (contexts[candidate.name]?.test(text) ?? false);
    });
    if (service !== undefined) {
      found.push({ line, service });
    }
  });
  return found;
}

export const defaultCredentialsRule: Rule = {
  id: "default-credentials",
  description:
    "Flags services deployed with the default password their image, chart, or documentation ships with, such as Grafana's `admin`, MinIO's `minioadmin`, RabbitMQ's `guest`, Keycloak's and pgAdmin's `admin`, and `postgres` or `root` for databases, outside development setups.",
  run({ files, config }) {
    if (!config.rules.defaultCredentials.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !deploymentFile.test(file.path) ||
        file.patch === undefined ||
        developmentOrExample.test(file.path) ||

        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const content = lines.map((entry) => entry.content).join("\n");
      const compose = composeFile.test(file.path) || (/\.ya?ml$/i.test(file.path) && composeServices.test(content) && !kubernetesKind.test(content));
      if ((compose || bareEnvFile.test(file.path)) && !deployedPath.test(file.path)) {
        return [];
      }

      const found = settings(lines, file.path);
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const names = [...new Set(found.map(({ service }) => service.name))];
      const admin = found.some(({ service }) => service.admin);
      return [
        {
          ruleId: "default-credentials",
          title: "Service deployed with its default password",
          severity: admin ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "set" : "sets"} ${listOf(names)} to the default password ${names.length === 1 ? "it ships" : "they ship"} with, which attackers and scanners try first. Anyone who reaches the service logs in as its administrator${admin ? ", and from its console can read the data, change the configuration, and often run code" : " and can read and change every database"}.`,
          recommendation:
            "Generate a long random password for each deployment, keep it in a secret store or a Kubernetes Secret, and pass it in with `secretKeyRef`, an `env_file` kept out of Git, or the chart's `existingSecret`. Rotate it on any deployment that already ran with the default."
        }
      ];
    });
  }
};
