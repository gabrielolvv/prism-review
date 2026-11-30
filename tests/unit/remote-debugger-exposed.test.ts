import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { remoteDebuggerExposedRule } from "../../src/rules/remote-debugger-exposed.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return remoteDebuggerExposedRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const jdwp = "ENV JAVA_TOOL_OPTIONS=\"-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005\"";

export function testRemoteDebuggerExposedReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("Dockerfile", ["FROM eclipse-temurin:21-jre", jdwp, "EXPOSE 8080 5005", "CMD [\"java\", \"-jar\", \"/app.jar\"]"])]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "high");
  assert.equal(finding?.title, "Remote debugger reachable over the network");
  assert.deepEqual(finding?.lines, [2]);
  assert.equal(
    finding?.message,
    "In line 2, the change opens the Java debugger, JDWP, on every network interface. Debuggers have no login, and whoever attaches controls the process: they can run any code as the service, read its memory, secrets included, and change its data."
  );
}

export function testRemoteDebuggerExposedReadsEachDebugger(): void {
  const cases: Array<[string, string[]]> = [
    ["k8s/deployment.yaml", ["            - name: JAVA_OPTS", "              value: -Xdebug -Xrunjdwp:transport=dt_socket,server=y,suspend=n,address=0.0.0.0:8000"]],
    ["scripts/start.sh", ["exec python -m debugpy --listen 0.0.0.0:5678 -m app"]],
    ["app/main.py", ["debugpy.listen((\"0.0.0.0\", 5678))"]],
    ["app/main.py", ["ptvsd.enable_attach(address=('0.0.0.0', 3000))"]],
    ["Dockerfile", ["CMD [\"dlv\", \"--listen=:2345\", \"--headless=true\", \"--api-version=2\", \"exec\", \"/app\"]"]],
    ["Procfile", ["web: rdbg --open --host 0.0.0.0 --port 12345 -c -- bundle exec rails s"]],
    ["docker/php/xdebug.ini", ["xdebug.mode=debug", "xdebug.discover_client_host=1"]],
    ["docker/php/Dockerfile", ["RUN echo \"xdebug.remote_connect_back=1\" >> /usr/local/etc/php/conf.d/xdebug.ini"]],
    ["docker-compose.yml", ["      XDEBUG_CONFIG: \"discover_client_host=true\""]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testRemoteDebuggerExposedSkipsLocalAndClientModes(): void {
  const cases: Array<[string, string[]]> = [
    ["Dockerfile", ["ENV JAVA_TOOL_OPTIONS=\"-agentlib:jdwp=transport=dt_socket,server=y,address=127.0.0.1:5005\""]],
    // Java 9 and later bind a bare port to localhost, and `server=n` connects out to a debugger.
    ["Dockerfile", ["ENV JAVA_TOOL_OPTIONS=\"-agentlib:jdwp=transport=dt_socket,server=y,address=5005\""]],
    ["Dockerfile", ["ENV JAVA_TOOL_OPTIONS=\"-agentlib:jdwp=transport=dt_socket,server=n,address=*:5005\""]],
    ["scripts/start.sh", ["python -m debugpy --listen 5678 -m app"]],
    ["scripts/start.sh", ["dlv --listen=127.0.0.1:2345 --headless exec ./app"]],
    ["docker/php/xdebug.ini", ["xdebug.discover_client_host=0", "xdebug.client_host=host.docker.internal"]],
    ["Dockerfile", ["# ENV JAVA_TOOL_OPTIONS=\"-agentlib:jdwp=transport=dt_socket,server=y,address=*:5005\""]],
    // Python that starts debugpy only when asked, and development runs.
    ["train.py", ["if args.debug:", "    debugpy.listen((\"0.0.0.0\", 5678))"]],
    ["run.sh", ["bundle exec rdebug-ide --host 0.0.0.0 --port 1234 -- bin/rails s -e development"]],
    [".air.toml", ["full_bin = \"dlv exec ./tmp/main --listen=0.0.0.0:40000 --headless=true\""]],
    // Build tools' run tasks, which developers use on their own machines.
    ["build.gradle", ["bootRun { jvmArgs '-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005' }"]],
    ["pom.xml", ["<jvmArguments>-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005</jvmArguments>"]],
    ["run.sh", ["mvn spring-boot:run -Dspring-boot.run.jvmArguments=\"-agentlib:jdwp=transport=dt_socket,server=y,address=*:5005\""]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testRemoteDebuggerExposedSkipsDevelopmentAndCanBeDisabled(): void {
  for (const path of ["Dockerfile.debug", "docker-compose.dev.yml", "docker-compose.override.yml", "docker-compose-hotreload.yml", "scripts/start-debugpy.sh", ".vscode/tasks.yaml", ".devcontainer/Dockerfile", "test/Dockerfile", "examples/app/Dockerfile"]) {
    assert.deepEqual(findings([added(path, [jdwp])]), [], path);
  }

  const config = prismConfigSchema.parse({ rules: { remoteDebuggerExposed: { enabled: false } } });
  assert.deepEqual(findings([added("Dockerfile", [jdwp])], config), []);
}
