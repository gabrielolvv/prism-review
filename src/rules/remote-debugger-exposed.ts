import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "jdwp" | "debugpy" | "delve" | "ruby" | "xdebug";
type Found = { line: number; kind: Kind };

// Container files, Compose files and manifests, scripts, units, JVM and PHP settings, and Python
// code that starts debugpy. Maven and Gradle files are left out: the JVM options there apply to
// `spring-boot:run`, `bootRun`, and test tasks on a developer's machine, not to the built artifact.
const startupFile =
  /\.(?:sh|bash|zsh|ps1|service|ya?ml|toml|conf|ini|env|properties|py|tf|tpl|j2|xml|cfg|vmoptions)$|(?:^|\/)(?:Dockerfile[^/]*|Containerfile|[^/]*\.dockerfile|Procfile|entrypoint[^/]*|\.env[^/]*|jvm\.options)$/i;
// Development setups, where a debugger on the network is the point: debug Compose files and
// Dockerfiles, overrides, local stacks, and editor launch configurations.
const devOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testing|testdata|fixtures?|examples?|samples?|demos?|local|localtest|dev|development|debug\w*|devcontainer|devspace|override|hot-?reload)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?|\.devcontainer|\.vscode|\.idea|\.run|\.config\/supervisord)\/|(?:^|\/)(?:pom\.xml|\.?air\.toml)$/i;
// Commands that run the app from its build tool or in development mode, which developers use on
// their own machines.
const developmentRun =
  /\bspring-boot:run\b|\bspring-boot\.run\.jvmArguments\b|\bbootRun\b|(?:\s-e|--environment|\b(?:RAILS|RACK|APP|NODE|FLASK)_ENV=)\s*["']?development\b/;
// Python code that starts debugpy only when asked, such as under `if args.debug:` a few lines up.
const debugGuard = /\bif\b.{0,80}(?:debug|DEBUG|Debug)|\bDEBUG\b/;
const commentLine = /^\s*(?:#|\/\/|;|\*|REM\b|::)/i;

// The JVM's debug agent, `-agentlib:jdwp=...` or the older `-Xrunjdwp:...`, listening (`server=y`)
// on every interface.
const jdwpOptions = /(?:-agentlib:jdwp=|-Xrunjdwp:)([^\s"']*)/g;
const jdwpServer = /(?:^|,)server=y\b/;
const jdwpAllInterfaces = /(?:^|,)address=(?:\*|0\.0\.0\.0|\[?::\]?):\d+/;
// debugpy, and the older ptvsd, listening on every interface.
const debugpy = /\bdebugpy\b/;
const listenAll = /--listen[=\s]+["']?(?:0\.0\.0\.0|\*|\[?::\]?):\d+/;
const debugpyCall = /\b(?:debugpy\.listen|ptvsd\.enable_attach)\s*\(\s*(?:address\s*=\s*)?\(?\s*["'](?:0\.0\.0\.0|::)["':]/;
// Delve, Go's debugger, headless with `--listen=:2345` or `0.0.0.0`.
const delve = /\bdlv\b/;
const headless = /--headless\b/;
const delveListen = /--listen[=\s]+["']?(?:0\.0\.0\.0|\[?::\]?)?:\d+/;
// Ruby's debug gem and ruby-debug-ide on every interface.
const rubyDebugger = /\b(?:rdbg|rdebug-ide)\b/;
const hostAll = /--host[=\s]+["']?(?:0\.0\.0\.0|::)\b/;
// Xdebug connecting to whatever address sends the request: `discover_client_host` in Xdebug 3 and
// `remote_connect_back` in Xdebug 2, in `php.ini`, `XDEBUG_CONFIG`, or a script that writes them.
const xdebugConnectBack = /\b(?:remote_connect_back|discover_client_host)\s*=\s*["']?(?:1|on|true|yes)\b/i;

function exposures(content: string): Kind[] {
  const kinds: Kind[] = [];
  for (const [, options] of content.matchAll(jdwpOptions)) {
    if (jdwpServer.test(options ?? "") && jdwpAllInterfaces.test(options ?? "")) {
      kinds.push("jdwp");
      break;
    }
  }
  if ((debugpy.test(content) && listenAll.test(content)) || debugpyCall.test(content)) {
    kinds.push("debugpy");
  }
  if (delve.test(content) && headless.test(content) && delveListen.test(content)) {
    kinds.push("delve");
  }
  if (rubyDebugger.test(content) && hostAll.test(content)) {
    kinds.push("ruby");
  }
  if (xdebugConnectBack.test(content)) {
    kinds.push("xdebug");
  }
  return kinds;
}

const phrases: Record<Kind, string> = {
  jdwp: "opens the Java debugger, JDWP, on every network interface",
  debugpy: "opens Python's debugpy on every network interface",
  delve: "runs Delve, Go's debugger, headless on every network interface",
  ruby: "opens a Ruby debugger on every network interface",
  xdebug: "turns on Xdebug's `discover_client_host` or `remote_connect_back`, which connects the debugger to whichever address sends the request"
};

export const remoteDebuggerExposedRule: Rule = {
  id: "remote-debugger-exposed",
  description:
    "Flags remote debuggers reachable over the network outside development setups: JDWP with `address=*:port`, debugpy and Delve listening on every interface, Ruby debuggers on `0.0.0.0`, and Xdebug's `discover_client_host` or `remote_connect_back`.",
  run({ files, config }) {
    if (!config.rules.remoteDebuggerExposed.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !startupFile.test(file.path) ||
        file.patch === undefined ||
        devOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found: Found[] = [];
      const lines = patchLines(file.patch);
      const python = /\.py$/i.test(file.path);
      lines.forEach(({ line, content, added }, index) => {
        if (!added || commentLine.test(content) || developmentRun.test(content)) {
          return;
        }
        if (python && lines.slice(Math.max(0, index - 8), index + 1).some((nearby) => debugGuard.test(nearby.content))) {
          return;
        }
        found.push(...exposures(content).map((kind) => ({ line, kind })));
      });
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      return [
        {
          ruleId: "remote-debugger-exposed",
          title: "Remote debugger reachable over the network",
          severity: "high" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the change ${listOf(kinds.map((kind) => phrases[kind]))}. Debuggers have no login, and whoever attaches controls the process: they can run any code as the service, read its memory, secrets included, and change its data.`,
          recommendation:
            "Keep debuggers out of production images and settings. Where you need one, bind it to `127.0.0.1`, such as `address=127.0.0.1:5005` for JDWP or `--listen 127.0.0.1:5678` for debugpy, and reach it through `kubectl port-forward` or an SSH tunnel. For Xdebug, set `client_host` to your own machine instead of discovering it from requests."
        }
      ];
    });
  }
};
