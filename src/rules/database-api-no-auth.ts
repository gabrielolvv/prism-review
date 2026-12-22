import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { deploymentFile, developmentOrExample, isLocalStack } from "./deployment-paths.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "hasura" | "postgrest" | "mongoExpress" | "pgweb" | "phpMyAdmin";
type Found = { line: number; kind: Kind };

const phpFile = /(?:^|\/)config\.(?:inc|user\.inc)\.php$/i;
const commentLine = /^\s*(?:#|\/\/|;|\*)/;

// Hasura: its image or its database settings with no admin secret anywhere in the file. A Dockerfile
// is left out, since its settings come from the platform at run time, and so is Hasura's metadata,
// which names the variable with `from_env`.
const hasuraEngine =
  /\b(?:image|repository)["']?\s*:\s*["']?(?:[\w.-]+\/)?hasura\/graphql-engine\b|^\s*-?\s*["']?HASURA_GRAPHQL_(?:DATABASE_URL|METADATA_DATABASE_URL|PG_DATABASE_URL)["']?\s*[:=]|^\s*-?\s*name:\s*["']?HASURA_GRAPHQL_(?:DATABASE_URL|METADATA_DATABASE_URL|PG_DATABASE_URL)\b/;
const hasuraMetadata = /(?:^|\/)metadata\//i;
const dockerfile = /(?:^|\/)(?:Dockerfile[^/]*|[^/]*\.dockerfile)$/i;
// Installed packages committed with the code, such as a bundled phpMyAdmin under `vendor`.
const installedPackages = /(?:^|\/)(?:vendor|node_modules|third_party|\.devilbox)\//i;
const hasuraSecret = /\bHASURA_GRAPHQL_ADMIN_SECRET\b|\bHASURA_GRAPHQL_ACCESS_KEY\b|\badminSecret\b|--admin-secret\b/;
// PostgREST serving anonymous requests as a superuser or the database owner.
const postgrestAnon = /\b(?:PGRST_DB_ANON_ROLE|db-anon-role)["']?\s*[:=]\s*["']?(?:postgres|supabase_admin|root|admin|superuser)["']?(?:\s|$|,)/;
// mongo-express with its login turned off.
const mongoExpressNoAuth = /\bME_CONFIG_BASICAUTH(?:_ENABLED)?["']?\s*[:=]\s*["']?(?:false|0|no)\b/i;
// pgweb connected to a database with no login of its own.
const pgwebImage = /\bsosedoff\/pgweb\b|\bpgweb\s+--(?:url|host|bind)\b/;
const pgwebDatabase = /\b(?:PGWEB_DATABASE_URL|DATABASE_URL)\b|--url[=\s]|--host[=\s]/;
const pgwebAuth = /--auth-user\b|\bPGWEB_AUTH_USER\b|\bAUTH_USER\b/;
// phpMyAdmin letting accounts without a password in, or connecting to any server a visitor names.
const phpMyAdminNoPassword = /\['AllowNoPassword'\]\s*=\s*true\b/i;
const phpMyAdminArbitrary = /\bPMA_ARBITRARY["']?\s*[:=]\s*["']?1\b/;

function findings(path: string, lines: PatchLine[]): Found[] {
  const text = lines.map(({ content }) => content).join("\n");
  const found: Found[] = [];
  const firstAdded = (pattern: RegExp) => lines.find(({ content, added }) => added && !commentLine.test(content) && pattern.test(content));
  if (!dockerfile.test(path) && !hasuraMetadata.test(path) && lines.some(({ content }) => hasuraEngine.test(content)) && !hasuraSecret.test(text)) {
    const line = firstAdded(hasuraEngine);
    if (line !== undefined) {
      found.push({ line: line.line, kind: "hasura" });
    }
  }
  if (pgwebImage.test(text) && pgwebDatabase.test(text) && !pgwebAuth.test(text)) {
    const line = firstAdded(pgwebImage);
    if (line !== undefined) {
      found.push({ line: line.line, kind: "pgweb" });
    }
  }
  for (const { line, content, added } of lines) {
    if (!added || commentLine.test(content)) {
      continue;
    }
    if (postgrestAnon.test(content)) {
      found.push({ line, kind: "postgrest" });
    } else if (mongoExpressNoAuth.test(content)) {
      found.push({ line, kind: "mongoExpress" });
    } else if (((phpFile.test(path) || dockerfile.test(path)) && phpMyAdminNoPassword.test(content)) || phpMyAdminArbitrary.test(content)) {
      found.push({ line, kind: "phpMyAdmin" });
    }
  }
  return found;
}

const phrases: Record<Kind, string> = {
  hasura: "runs Hasura without `HASURA_GRAPHQL_ADMIN_SECRET`, so every request is treated as its admin",
  postgrest: "runs PostgREST with a superuser as the role for anonymous requests",
  mongoExpress: "turns mongo-express's login off",
  pgweb: "connects pgweb to a database without a login of its own",
  phpMyAdmin: "lets phpMyAdmin accept accounts without a password or connect to any server a visitor names"
};

export const databaseApiNoAuthRule: Rule = {
  id: "database-api-no-auth",
  description:
    "Flags database APIs and admin consoles deployed without a login: Hasura without an admin secret, PostgREST serving anonymous requests as a superuser, mongo-express with basic auth off, pgweb without `--auth-user`, and phpMyAdmin with `AllowNoPassword` or `PMA_ARBITRARY`.",
  run({ files, config }) {
    if (!config.rules.databaseApiNoAuth.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !(deploymentFile.test(file.path) || phpFile.test(file.path)) ||
        file.patch === undefined ||
        developmentOrExample.test(file.path) ||
        installedPackages.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      if (isLocalStack(file.path, lines.map(({ content }) => content).join("\n"))) {
        return [];
      }
      const found = findings(file.path, lines);
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      return [
        {
          ruleId: "database-api-no-auth",
          title: "Database API or console without a login",
          // phpMyAdmin's settings still leave its login page in front of accounts with passwords.
          severity: kinds.every((kind) => kind === "phpMyAdmin") ? ("warning" as const) : ("high" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the change ${listOf(kinds.map((kind) => phrases[kind]))}. Anyone who reaches it can read, change, and delete the database's data, and often run SQL or change its schema.`,
          recommendation:
            "Set a long random `HASURA_GRAPHQL_ADMIN_SECRET` and a JWT or webhook for users, give PostgREST a dedicated `anon` role with only the grants anonymous users need, keep mongo-express's basic auth and pgweb's `--auth-user` on, and turn off phpMyAdmin's `AllowNoPassword` and `PMA_ARBITRARY`. Keep admin consoles on a private network or behind your single sign-on."
        }
      ];
    });
  }
};
