import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { insecureGitSourceRule } from "../../src/rules/insecure-git-source.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return insecureGitSourceRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testInsecureGitSourceReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("Dockerfile", ["FROM debian:12", "RUN git clone http://git.acme.io/tools/build.git /opt/build && make -C /opt/build"])]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Code fetched over unencrypted Git");
  assert.deepEqual(finding?.lines, [2]);
  assert.equal(
    finding?.message,
    "In line 2, the change fetches code with Git over `http://`, which neither encrypts the connection nor proves who the server is. Anyone on the network path, such as a shared Wi-Fi, a compromised router, or a hostile mirror, can hand back different code, which then runs in your build or app."
  );

  const [submodule] = findings([added(".gitmodules", ["[submodule \"vendor/lib\"]", "\tpath = vendor/lib", "\turl = git://github.com/acme/lib.git"])]);
  assert.equal(submodule?.severity, "warning");
  assert.match(submodule?.message ?? "", /adds a Git submodule over `git:\/\/`.*checks the pinned commit/);
}

export function testInsecureGitSourceReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    ["scripts/bootstrap.sh", ["git clone --depth 1 -b main git://github.com/acme/tools.git"]],
    [".github/workflows/build.yml", ["      - run: git submodule add http://git.acme.io/proto.git proto"]],
    ["Makefile", ["\tgit remote add upstream http://git.acme.io/app.git"]],
    ["package.json", ["  \"dependencies\": {", "    \"left-pad\": \"git://github.com/acme/left-pad.git#v1.3.0\",", "    \"utils\": \"git+http://git.acme.io/utils.git\""]],
    ["Gemfile", ["gem \"rails_admin\", git: \"git://github.com/acme/rails_admin.git\""]],
    ["Cargo.toml", ["serde = { git = \"git://github.com/acme/serde\" }"]],
    ["infra/main.tf", ["  source = \"git::http://git.acme.io/modules/vpc.git?ref=v1.2.0\""]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testInsecureGitSourceSkipsEncryptedAndLocalUrls(): void {
  const cases: Array<[string, string[]]> = [
    ["Dockerfile", ["RUN git clone https://github.com/acme/tools.git", "RUN git clone git@github.com:acme/tools.git"]],
    [".gitmodules", ["\turl = https://github.com/acme/lib.git"]],
    // Rewrites that turn old URLs into HTTPS, and package metadata rather than dependencies.
    ["scripts/ci.sh", ["git config --global url.\"https://\".insteadOf git://"]],
    ["package.json", ["  \"repository\": {", "    \"type\": \"git\",", "    \"url\": \"git://github.com/acme/app.git\""]],
    // Local servers, and comments.
    ["scripts/dev.sh", ["git clone http://localhost:3000/acme/app.git", "git clone git://127.0.0.1/app"]],
    [".gitlab-ci.yml", ["    - git clone http://gitlab-ci-token:${CI_JOB_TOKEN}@gitlab-gitlab/acme/app.git", "    - git clone http://192.168.1.93/acme/app.git", "    - git clone http://${GIT_HOST}/acme/app.git"]],
    ["Dockerfile", ["# RUN git clone http://git.acme.io/tools.git"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testInsecureGitSourceSkipsTestsAndCanBeDisabled(): void {
  const lines = ["git clone git://github.com/acme/tools.git"];
  assert.deepEqual(findings([added("test/setup.sh", lines)]), []);
  assert.deepEqual(findings([added("examples/build.sh", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { insecureGitSource: { enabled: false } } });
  assert.deepEqual(findings([added("scripts/setup.sh", lines)], config), []);
}
