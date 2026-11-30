import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "kubectlProxy" | "codeServer" | "ttyd" | "gotty" | "vnc";
type Found = { line: number; kind: Kind };

// Scripts, units, container files, and the manifests and Compose files that start these tools.
const startupFile =
  /\.(?:sh|bash|zsh|ps1|service|ya?ml|toml|conf|ini|env)$|(?:^|\/)(?:Dockerfile[^/]*|Containerfile|[^/]*\.dockerfile|Procfile|Makefile|supervisord\.conf|entrypoint[^/]*)$/i;
const documentation = /\.(?:md|mdx|markdown|rst|txt|adoc|html?)$/i;
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|local|dev|devcontainer)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?|\.devcontainer)\//i;
// Collections of commands as data, such as GTFOBins entries and exploit or payload databases.
const commandCatalog = /gtfo|exploit|payload|datasets?\/|knowledge|cheat-?sheet|wordlist/i;
const commentLine = /^\s*(?:#|\/\/|REM\b|::)/i;
// Messages and catalog entries that quote a command rather than run it.
const echoed = /\b(?:echo|printf|info|warn|log|debug|say|msg|note)\b\s+["']|\b(?:echo|printf)\b|^\s*-?\s*["']?(?:code|template|example|description|title)["']?\s*:/;

// `kubectl proxy` on every interface: the Kubernetes API with kubectl's own credentials, and no login.
const kubectlProxy = /\bkubectl\s+proxy\b[^\n]*--address[=\s]+["']?(?:0\.0\.0\.0|::|\*)/;
// code-server, VS Code's browser build, with its password turned off.
const codeServerFlag = /\bcode-server\b[^\n]*--auth[=\s]+["']?none\b/;
const codeServerConfig = /^\s*auth\s*:\s*["']?none\b/;
const codeServerLocal = /--(?:bind-addr|host)[=\s]+["']?(?:127\.0\.0\.1|localhost)\b/;
// ttyd serves a terminal on every interface unless `-i` names one; `-c` sets a login.
const ttyd = /(?:^|[\s"'\/;&|])ttyd\s/;
const shellCommand = /\s(?:bash|sh|zsh|fish|login|su|tmux|screen|\/bin\/\w+|\/usr\/bin\/\w+)\b/;
const ttydGuard = /\s(?:-c|--credential)[=\s]|\s(?:-i|--interface)[=\s]+["']?(?:lo|127\.0\.0\.1|localhost|\/)|--auth-header/;
// GoTTY with clients allowed to type, `-w`, and no `-c` login.
const gottyWritable = /\bgotty\b[^\n]*\s(?:-w|--permit-write)\b/;
const gottyGuard = /\s(?:-c|--credential)[=\s]|--address[=\s]+["']?(?:127\.0\.0\.1|localhost)/;
// VNC servers without a password.
const vncNoPassword = /\bx11vnc\b[^\n]*\s-nopw\b|\bSecurityTypes[=\s]+["']?None\b|\bvncserver\b[^\n]*-SecurityTypes[=\s]+["']?None\b/i;
const vncLocalOnly = /\s-localhost\b|-rfbport[^\n]*\s-listen\s+(?:127\.0\.0\.1|localhost)|\blocalhost\s*=\s*(?:yes|1)\b/i;

function exposures(path: string, lines: ReturnType<typeof patchLines>): Found[] {
  const found: Found[] = [];
  // code-server's `config.yaml`, under a `code-server` folder or with the name in the file name.
  const codeServerFile = /code-server[^\n]*\.ya?ml$/i.test(path);
  for (const { line, content, added } of lines) {
    if (!added || commentLine.test(content) || echoed.test(content)) {
      continue;
    }
    // Exec-form arrays, such as `["code-server", "--auth", "none"]`, read as one command line.
    const command = ` ${content.replace(/["',[\]]/g, " ")}`;
    if (kubectlProxy.test(command)) {
      found.push({ line, kind: "kubectlProxy" });
    } else if ((codeServerFlag.test(command) && !codeServerLocal.test(command)) || (codeServerFile && codeServerConfig.test(command))) {
      found.push({ line, kind: "codeServer" });
    } else if (ttyd.test(command) && shellCommand.test(command.slice(command.search(ttyd))) && !ttydGuard.test(command)) {
      found.push({ line, kind: "ttyd" });
    } else if (gottyWritable.test(command) && !gottyGuard.test(command)) {
      found.push({ line, kind: "gotty" });
    } else if (vncNoPassword.test(command) && !vncLocalOnly.test(command)) {
      found.push({ line, kind: "vnc" });
    }
  }
  return found;
}

const phrases: Record<Kind, string> = {
  kubectlProxy: "runs `kubectl proxy` on every interface, which hands its cluster credentials to anyone who reaches the port",
  codeServer: "runs code-server with `--auth none`, an editor and terminal in the browser without a password",
  ttyd: "serves a shell with ttyd, which listens on every interface by default, without a `-c` login",
  gotty: "serves a writable terminal with GoTTY's `-w` without a `-c` login",
  vnc: "runs a VNC server without a password"
};

export const remoteShellNoAuthRule: Rule = {
  id: "remote-shell-no-auth",
  description:
    "Flags tools that give a shell, desktop, or cluster access over the network without a login: `kubectl proxy` on every interface, code-server with `--auth none`, ttyd and writable GoTTY without credentials, and VNC without a password.",
  run({ files, config }) {
    if (!config.rules.remoteShellNoAuth.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !startupFile.test(file.path) ||
        file.patch === undefined ||
        documentation.test(file.path) ||
        commandCatalog.test(file.path) ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found = exposures(file.path, patchLines(file.patch));
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      return [
        {
          ruleId: "remote-shell-no-auth",
          title: "Remote shell or desktop without a login",
          severity: "high" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the change ${listOf(kinds.map((kind) => phrases[kind]))}. Anyone who can reach the port runs commands as the service's user, with the files and credentials on that machine.`,
          recommendation:
            "Keep these tools on `127.0.0.1` and reach them through SSH or `kubectl port-forward`, or put a login in front: code-server's password, ttyd's and GoTTY's `-c user:password` behind TLS, or a VNC password. Use `kubectl port-forward` to a single service instead of `kubectl proxy --address=0.0.0.0`."
        }
      ];
    });
  }
};
