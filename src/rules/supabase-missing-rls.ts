import { minimatch } from "minimatch";
import type { ChangedFile } from "../analysis/changed-file.js";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

const sqlFile = /\.sql$/i;
// Supabase projects: migrations and declarative schemas under `supabase/`, or SQL that uses
// Supabase's auth helpers and roles.
const supabasePath = /(?:^|\/)supabase\//i;
const supabaseSql = /\bauth\.(?:uid|jwt|role)\s*\(\)|\bto\s+(?:anon|authenticated)\b|\bauth\.users\b|\bstorage\.objects\b/i;
const testOrExample = /(?:^|[\/_.-])(?:tests?|testdata|fixtures?|examples?|samples?|demos?|seeds?)(?:[\/_.-]|$)|(?:^|\/)(?:docs?)\//i;
const commentLine = /^\s*--/;

// `create table [if not exists] [public.]name`, with or without quotes.
const createTable = /^\s*create\s+(?:unlogged\s+)?table\s+(?:if\s+not\s+exists\s+)?(?:"?(\w+)"?\.)?"?(\w+)"?/i;
// `create [or replace] view [public.]name`, and whether it runs as the querying user.
const createView = /^\s*create\s+(?:or\s+replace\s+)?(?:materialized\s+)?view\s+(?:if\s+not\s+exists\s+)?(?:"?(\w+)"?\.)?"?(\w+)"?/i;
const securityInvoker = /\bsecurity_invoker\s*=\s*(?:true|on|1)\b/i;

// Row level security enabled for many tables at once, such as `execute format('alter table public.%I
// enable row level security', t)` in a loop over the schema's tables.
const dynamicRls = /\balter\s+table\s+[^;\n]*%[IsL][^;\n]*\b(?:enable|force)\s+row\s+level\s+security\b/i;

function enabledRls(text: string, name: string): boolean {
  if (dynamicRls.test(text)) {
    return true;
  }
  return new RegExp(`\\balter\\s+table\\s+(?:only\\s+)?(?:if\\s+exists\\s+)?(?:"?public"?\\.)?"?${name}"?\\s+(?:enable|force)\\s+row\\s+level\\s+security\\b`, "i").test(text);
}

function revokedFromApi(text: string, name: string): boolean {
  return new RegExp(`\\brevoke\\s+(?:all|select)[^;]*\\bon\\s+(?:table\\s+)?(?:"?public"?\\.)?"?${name}"?\\s+from\\s+[^;]*\\banon\\b`, "i").test(text);
}

type Found = { line: number; kind: "table" | "view"; name: string };

function addedSql(files: ChangedFile[]): string {
  return files
    .filter((file) => sqlFile.test(file.path) && file.patch !== undefined)
    .flatMap((file) => patchLines(file.patch ?? "").filter(({ added }) => added).map(({ content }) => content))
    .join("\n");
}

export const supabaseMissingRlsRule: Rule = {
  id: "supabase-missing-rls",
  description:
    "Flags Supabase tables created in the `public` schema without row level security, which the auto-generated API exposes to anyone with the project's public anon key, and views that bypass row level security without `security_invoker`.",
  run({ files, config }) {
    if (!config.rules.supabaseMissingRls.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;
    // A later migration in the same change may enable row level security for the table.
    const changeSql = addedSql(files);

    return files.flatMap((file) => {
      if (
        !sqlFile.test(file.path) ||
        file.patch === undefined ||
        testOrExample.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const fileText = lines.map(({ content }) => content).join("\n");
      if (!supabasePath.test(file.path) && !supabaseSql.test(fileText)) {
        return [];
      }

      const found: Found[] = [];
      lines.forEach(({ line, content, added }, index) => {
        if (!added || commentLine.test(content)) {
          return;
        }
        const table = createTable.exec(content);
        if (table !== null) {
          const [, schema, name = ""] = table;
          if ((schema === undefined || schema.toLowerCase() === "public") && !enabledRls(changeSql, name) && !revokedFromApi(changeSql, name)) {
            found.push({ line, kind: "table", name });
          }
          return;
        }
        const view = createView.exec(content);
        if (view !== null) {
          const [, schema, name = ""] = view;
          // The view's options sit on the `create view` line or the next few, before `as`.
          const header = lines
            .slice(index, index + 4)
            .map((entry) => entry.content)
            .join(" ");
          if ((schema === undefined || schema.toLowerCase() === "public") && !securityInvoker.test(header) && !revokedFromApi(changeSql, name)) {
            found.push({ line, kind: "view", name });
          }
        }
      });
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const tables = found.filter(({ kind }) => kind === "table").map(({ name }) => `\`${name}\``);
      const views = found.filter(({ kind }) => kind === "view").map(({ name }) => `\`${name}\``);
      const parts = [
        ...(tables.length > 0 ? [`${tables.length === 1 ? "the table" : "the tables"} ${listOf(tables)} without row level security`] : []),
        ...(views.length > 0 ? [`${views.length === 1 ? "the view" : "the views"} ${listOf(views)} without \`security_invoker\``] : [])
      ];
      return [
        {
          ruleId: "supabase-missing-rls",
          title: "Supabase table open to the public API",
          severity: tables.length > 0 ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "create" : "creates"} ${listOf(parts)} in the \`public\` schema. Supabase's API serves that schema to anyone with the project's anon key, which ships in every client app, so they can read${tables.length > 0 ? ", insert, change, and delete every row" : " every row the view's owner can see, past the tables' policies"}.`,
          recommendation:
            "Run `alter table public.<name> enable row level security;` in the same migration and add policies for the access each role needs, such as `using (auth.uid() = user_id)`. Create views `with (security_invoker = true)` so the querying user's policies apply, and keep internal tables in a schema the API does not expose, or revoke `anon`'s privileges on them."
        }
      ];
    });
  }
};
