import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { supabaseMissingRlsRule } from "../../src/rules/supabase-missing-rls.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return supabaseMissingRlsRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const migration = "supabase/migrations/20261201120000_profiles.sql";

export function testSupabaseMissingRlsReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added(migration, ["create table public.profiles (", "  id uuid primary key references auth.users,", "  full_name text", ");", "create table invoices (id bigint primary key, amount numeric);"])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Supabase table open to the public API");
  assert.deepEqual(finding?.lines, [1, 5]);
  assert.equal(
    finding?.message,
    "Lines 1, 5 create the tables `profiles` and `invoices` without row level security in the `public` schema. Supabase's API serves that schema to anyone with the project's anon key, which ships in every client app, so they can read, insert, change, and delete every row."
  );

  const [view] = findings([added(migration, ["create view public.order_totals as", "  select user_id, sum(amount) from orders group by user_id;"])]);
  assert.equal(view?.severity, "warning");
  assert.match(view?.message ?? "", /the view `order_totals` without `security_invoker`.*past the tables' policies/);
}

export function testSupabaseMissingRlsReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    [migration, ["CREATE TABLE IF NOT EXISTS \"public\".\"messages\" ("]],
    ["supabase/schemas/orders.sql", ["create table orders (id bigint primary key);"]],
    // A project's SQL outside `supabase/` that uses Supabase's auth helpers.
    ["db/migrations/002_todos.sql", ["create table todos (id bigint, user_id uuid references auth.users);"]],
    [migration, ["create or replace view leaderboard with (security_barrier) as select * from scores;"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testSupabaseMissingRlsSkipsProtectedObjects(): void {
  const cases: Array<ChangedFile[]> = [
    [added(migration, ["create table public.profiles (id uuid primary key);", "alter table public.profiles enable row level security;"])],
    // Row level security enabled in another migration of the same change.
    [added(migration, ["create table notes (id bigint);"]), added("supabase/migrations/20261201120100_rls.sql", ["alter table \"notes\" enable row level security;"])],
    // Tables in schemas the API does not serve, revoked tables, and views that run as the caller.
    [added(migration, ["create table private.secrets (id bigint);", "create table internal_jobs (id bigint);", "revoke all on table internal_jobs from anon, authenticated;"])],
    [added(migration, ["create view public.my_orders with (security_invoker = true) as", "  select * from orders;"])],
    [added(migration, ["-- create table public.legacy (id bigint);"])],
    // Row level security enabled in a loop over the schema's tables.
    [added(migration, ["create table public.cases (id bigint);", "do $$ declare t text; begin", "  for t in select tablename from pg_tables where schemaname = 'public' loop", "    execute format('alter table public.%I enable row level security', t);", "  end loop; end $$;"])]
  ];
  for (const files of cases) {
    assert.deepEqual(findings(files), [], files.map((file) => file.patch).join(" | "));
  }
}

export function testSupabaseMissingRlsSkipsOtherProjectsAndCanBeDisabled(): void {
  const lines = ["create table public.profiles (id uuid primary key);"];
  // Plain Postgres projects, which have no public API in front of the database.
  assert.deepEqual(findings([added("db/migrations/001_init.sql", lines)]), []);
  assert.deepEqual(findings([added("supabase/tests/database/profiles.test.sql", lines)]), []);
  assert.deepEqual(findings([added("supabase/seed.sql", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { supabaseMissingRls: { enabled: false } } });
  assert.deepEqual(findings([added(migration, lines)], config), []);
}
