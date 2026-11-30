import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { openFileShareRule } from "../../src/rules/open-file-share.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return openFileShareRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testOpenFileShareReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("roles/nfs/files/exports", ["/srv/nfs/data *(rw,sync,no_subtree_check,no_root_squash)", "/srv/nfs/media *(ro,sync)"])]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "File share open to anyone");
  assert.deepEqual(finding?.lines, [1, 2]);
  assert.equal(
    finding?.message,
    "In lines 1, 2, the change exports a folder over NFS to any host, with write access. Anyone who reaches the service can read, replace, and plant files there, such as scripts and binaries other machines run, and `no_root_squash` lets a client's root user act as root on the export."
  );

  const [readOnly] = findings([added("etc/exports", ["/srv/public *(ro,all_squash)"])]);
  assert.equal(readOnly?.severity, "warning");
  assert.match(readOnly?.message ?? "", /read every file there\.$/);
}

export function testOpenFileShareReadsEachService(): void {
  const cases: Array<[string, string[], "high" | "warning"]> = [
    ["scripts/setup-nfs.sh", ["echo \"/mnt/share 0.0.0.0/0(rw,sync)\" | sudo tee -a /etc/exports"], "high"],
    ["ansible/nfs.yml", ["    line: \"/export/k8s *(rw,sync,no_subtree_check,insecure)\""], "high"],
    ["scripts/nfs_server_setup.sh", ["echo \"${NFS_DIR} *(rw,sync,no_subtree_check,no_root_squash)\" >> /etc/exports"], "high"],
    ["scripts/helper.sh", ["echo -e \"\\n$MOUNTPOINT   *(rw,sync)\" >> /etc/exports"], "high"],
    ["roles/nfs/vars/main.yml", ["    options: \"*(rw,sync,no_root_squash)\""], "high"],
    ["samba/smb.conf", ["[global]", "   map to guest = bad user", "[share]", "   path = /srv/share", "   guest ok = yes", "   read only = no"], "high"],
    ["roles/samba/templates/smb.conf.j2", ["[public]", "path = /srv/public", "public = yes", "writable = no"], "warning"],
    ["vsftpd/vsftpd.conf", ["anonymous_enable=YES", "anon_upload_enable=YES", "write_enable=YES"], "high"],
    ["docker/ftp/Dockerfile", ["RUN sed -i 's/anonymous_enable=NO/anonymous_enable=YES/' /etc/vsftpd.conf"], "warning"]
  ];
  for (const [path, lines, severity] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.equal(result[0]?.severity, severity, path);
  }
}

export function testOpenFileShareSkipsLimitedShares(): void {
  const cases: Array<[string, string[]]> = [
    // Exports to named hosts and subnets.
    ["etc/exports", ["/srv/nfs 10.0.0.0/24(rw,sync,no_root_squash) backup.example.com(ro)"]],
    // Samba shares with logins, the printers share, and guest settings in `[global]`.
    ["samba/smb.conf", ["[share]", "   path = /srv/share", "   valid users = alice", "   read only = no"]],
    ["samba/smb.conf", ["[printers]", "   guest ok = yes", "   printable = yes"]],
    ["samba/smb.conf", ["[global]", "   guest ok = yes"]],
    // FTP without anonymous login, scripts that turn it off, and comments.
    ["vsftpd/vsftpd.conf", ["anonymous_enable=NO", "local_enable=YES"]],
    ["scripts/harden.sh", ["sed -i 's/anonymous_enable=YES/anonymous_enable=NO/' /etc/vsftpd.conf"]],
    ["etc/exports", ["# /srv/nfs *(rw,sync)"]],
    // `public = yes` outside Samba.
    ["config/app.conf", ["[repo]", "public = yes", "writable = yes"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testOpenFileShareSkipsTestsAndCanBeDisabled(): void {
  const lines = ["/srv/nfs *(rw,sync,no_root_squash)"];
  assert.deepEqual(findings([added("test/fixtures/exports", lines)]), []);
  assert.deepEqual(findings([added("examples/nfs/exports", lines)]), []);
  assert.deepEqual(findings([added("vulhub/samba/smb.conf", ["[myshare]", "guest ok = yes", "writable = yes"])]), []);

  const config = prismConfigSchema.parse({ rules: { openFileShare: { enabled: false } } });
  assert.deepEqual(findings([added("etc/exports", lines)], config), []);
}
