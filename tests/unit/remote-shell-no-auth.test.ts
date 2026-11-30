import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { remoteShellNoAuthRule } from "../../src/rules/remote-shell-no-auth.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return remoteShellNoAuthRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testRemoteShellNoAuthReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("deploy/ops/start.sh", ["#!/bin/sh", "kubectl proxy --address=0.0.0.0 --accept-hosts='.*' --port=8001 &", "ttyd -p 7681 bash"])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Remote shell or desktop without a login");
  assert.deepEqual(finding?.lines, [2, 3]);
  assert.equal(
    finding?.message,
    "In lines 2, 3, the change runs `kubectl proxy` on every interface, which hands its cluster credentials to anyone who reaches the port and serves a shell with ttyd, which listens on every interface by default, without a `-c` login. Anyone who can reach the port runs commands as the service's user, with the files and credentials on that machine."
  );
}

export function testRemoteShellNoAuthReadsEachTool(): void {
  const cases: Array<[string, string[]]> = [
    ["Dockerfile", ["CMD [\"code-server\", \"--bind-addr\", \"0.0.0.0:8080\", \"--auth\", \"none\"]"]],
    ["Dockerfile", ["ENTRYPOINT code-server --bind-addr 0.0.0.0:8080 --auth none /workspace"]],
    ["deploy/code-server/config.yaml", ["bind-addr: 0.0.0.0:8080", "auth: none"]],
    ["k8s/terminal.yaml", ["        command: [\"gotty\", \"-w\", \"--port\", \"8080\", \"bash\"]", "      - name: x"]],
    ["k8s/terminal.yaml", ["          args: [\"ttyd\", \"-W\", \"/bin/bash\"]"]],
    ["supervisord.conf", ["[program:vnc]", "command=x11vnc -display :0 -forever -shared -nopw"]],
    ["deploy/desktop/start.sh", ["vncserver :1 -geometry 1280x800 -SecurityTypes None"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testRemoteShellNoAuthSkipsLocalAndAuthenticatedTools(): void {
  const cases: Array<[string, string[]]> = [
    // kubectl proxy on localhost, and port forwarding.
    ["start.sh", ["kubectl proxy --port=8001"]],
    ["start.sh", ["kubectl port-forward svc/grafana 3000:3000"]],
    // Logins and loopback.
    ["Dockerfile", ["CMD code-server --bind-addr 0.0.0.0:8080 --auth password"]],
    ["start.sh", ["ttyd -c admin:$TTYD_PASSWORD -p 7681 bash"]],
    ["start.sh", ["ttyd -i lo -p 7681 bash"]],
    ["start.sh", ["gotty -w -c user:$PASS bash"]],
    ["start.sh", ["gotty top"]],
    ["start.sh", ["x11vnc -display :0 -localhost -nopw"]],
    // Messages and comments.
    ["start.sh", ["echo 'run: kubectl proxy --address=0.0.0.0'"]],
    ["start.sh", ["# ttyd -p 7681 bash"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testRemoteShellNoAuthSkipsTestsAndCanBeDisabled(): void {
  const lines = ["ttyd -p 7681 bash"];
  assert.deepEqual(findings([added("test/e2e/start.sh", lines)]), []);
  assert.deepEqual(findings([added(".devcontainer/start.sh", lines)]), []);
  assert.deepEqual(findings([added("README.md", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { remoteShellNoAuth: { enabled: false } } });
  assert.deepEqual(findings([added("start.sh", lines)], config), []);
}
