import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { passwordlessSudoRule } from "../../src/rules/passwordless-sudo.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return passwordlessSudoRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const dockerfile = [
  "FROM ubuntu:24.04",
  "RUN useradd -m app && apt-get update && apt-get install -y sudo",
  "RUN echo \"app ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/app",
  "USER app"
];

export function testPasswordlessSudoReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("Dockerfile", dockerfile)]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Passwordless sudo in a container image");
  assert.deepEqual(finding?.lines, [3]);
  assert.equal(
    finding?.message,
    "Line 3 gives the `app` user `sudo` for every command without a password. Running the image as a non-root user then protects nothing: anyone who gets code running as that user, through a bug in the app or a compromised dependency, can become root in the container with `sudo`, read and change everything in it, and attack the host from there."
  );
}

export function testPasswordlessSudoReadsEachForm(): void {
  const cases: Array<[string, string[], RegExp]> = [
    ["images/api/Containerfile", ["RUN echo '%wheel ALL=(ALL:ALL) NOPASSWD:ALL' >> /etc/sudoers"], /the `wheel` group/],
    ["build/app.dockerfile", ["RUN echo \"${USERNAME} ALL=(root) NOPASSWD:ALL\" > /etc/sudoers.d/${USERNAME}"], /gives a user/],
    ["rootfs/etc/sudoers.d/app", ["app ALL=(ALL) NOPASSWD: ALL"], /the `app` user/],
    ["docker/entrypoint.sh", ["echo \"$RUN_AS ALL=(ALL) NOPASSWD: ALL\" >> /etc/sudoers"], /gives a user/],
    ["Dockerfile", ["RUN echo 'ALL ALL = (ALL) NOPASSWD: ALL' >> /etc/sudoers"], /gives every user/],
    ["Dockerfile", ["RUN usermod -aG sudo app && sed -i 's/%sudo\\tALL=(ALL:ALL) ALL/%sudo ALL=(ALL:ALL) NOPASSWD:ALL/' /etc/sudoers"], /the `sudo` group/]
  ];
  for (const [path, lines, message] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.match(result[0]?.message ?? "", message, path);
  }
}

export function testPasswordlessSudoSkipsLimitedGrants(): void {
  const cases: Array<[string, string[]]> = [
    // One command without a password, and sudo with a password.
    ["Dockerfile", ["RUN echo \"app ALL=(root) NOPASSWD: /usr/bin/apt-get\" > /etc/sudoers.d/app"]],
    ["Dockerfile", ["RUN echo \"app ALL=(ALL) ALL\" > /etc/sudoers.d/app"]],
    ["Dockerfile", ["# RUN echo \"app ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/app"]],
    // Root, CI build users, and development and teaching environments.
    ["Dockerfile", ["RUN echo 'root ALL=(ALL) NOPASSWD:ALL' >> /etc/sudoers"]],
    ["images/ci/Dockerfile", ["RUN echo 'circleci ALL=NOPASSWD: ALL' >> /etc/sudoers.d/circleci"]],
    ["Dockerfile", ["RUN echo \"developer ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/developer"]],
    ["extras/docker/development-fedora/Dockerfile", ["RUN echo \"wger ALL=(ALL) NOPASSWD:ALL\" > /etc/sudoers.d/wger"]],
    // Scripts outside images, such as a provisioning script for a VM.
    ["scripts/provision.sh", ["echo \"vagrant ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/vagrant"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testPasswordlessSudoSkipsDevelopmentAndCanBeDisabled(): void {
  for (const path of [".devcontainer/Dockerfile", "Dockerfile.dev", "docker/dev/Dockerfile", ".gitpod.Dockerfile", "test/Dockerfile", "examples/Dockerfile"]) {
    assert.deepEqual(findings([added(path, dockerfile)]), [], path);
  }

  const config = prismConfigSchema.parse({ rules: { passwordlessSudo: { enabled: false } } });
  assert.deepEqual(findings([added("Dockerfile", dockerfile)], config), []);
}
