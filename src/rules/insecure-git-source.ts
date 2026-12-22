import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "command" | "submodule" | "dependency";
type Found = { line: number; kind: Kind; url: string };

// Scripts, container files, CI pipelines, and build files that run Git.
const commandFile =
  /\.(?:sh|bash|zsh|ps1|ya?ml|mk|cmake|nix|bat|cmd)$|(?:^|\/)(?:Dockerfile[^/]*|Containerfile[^/]*|[^/]*\.dockerfile|Makefile|GNUmakefile|Jenkinsfile|Vagrantfile|entrypoint[^/]*)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|\/\/|;|REM\b|::)/i;

// `git clone`, `fetch`, `pull`, `submodule add`, and `remote add` or `set-url` with an `http://` or
// `git://` URL, neither of which encrypts or authenticates the server.
const gitCommand = /\bgit\s+(?:clone|fetch|pull|submodule\s+add|remote\s+(?:add|set-url))\b[^\n]{0,200}?\s["']?((?:http|git):\/\/[^\s"'`;)]+)/;
// A submodule's `url` in `.gitmodules`.
const submoduleUrl = /^\s*url\s*=\s*((?:http|git):\/\/\S+)/;
// Git dependencies in package manifests and Terraform module sources.
const dependencies: Array<{ file: RegExp; pattern: RegExp }> = [
  // npm's `"name": "git://..."` and `"git+http://..."`, but not the `repository` field's `url`.
  { file: /(?:^|\/)package\.json$/i, pattern: /^\s*"(?!url"|homepage"|bugs")[^"]+"\s*:\s*"((?:git\+)?(?:http|git):\/\/[^"]+)"/ },
  // Bundler's `git: "git://..."` and `:git => "http://..."`.
  { file: /(?:^|\/)(?:Gemfile|[^/]*\.gemspec)$/i, pattern: /(?:\bgit:|:git\s*=>)\s*["']((?:http|git):\/\/[^"']+)["']/ },
  // Cargo's `git = "git://..."`.
  { file: /(?:^|\/)Cargo\.toml$/i, pattern: /\bgit\s*=\s*"((?:http|git):\/\/[^"]+)"/ },
  // Terraform's `source = "git::http://..."`.
  { file: /\.(?:tf|hcl)$/i, pattern: /\bsource\s*=\s*"git::((?:http|git):\/\/[^"]+)"/ }
];
// The machine itself, test servers, private addresses, and single-label names such as a Compose or
// Kubernetes service, where the traffic stays on a local network, and hosts a template fills in.
const localHost =
  /^(?:git\+)?(?:http|git):\/\/(?:[^@/\s]*@)?(?:localhost|127\.\d+\.\d+\.\d+|\[::1\]|0\.0\.0\.0|host\.docker\.internal|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+|[\w-]+|[\w.-]+\.(?:local|localhost|internal|lan|test|example|svc|cluster\.local))(?:[:/]|$)|^(?:git\+)?(?:http|git):\/\/(?:[^@/\s]*@)?[$%{<]/i;

function findings(path: string, lines: ReturnType<typeof patchLines>): Found[] {
  const found: Found[] = [];
  const submodules = /(?:^|\/)\.gitmodules$/.test(path);
  const dependency = dependencies.find(({ file }) => file.test(path));
  for (const { line, content, added } of lines) {
    if (!added || commentLine.test(content)) {
      continue;
    }
    let match: { kind: Kind; url: string } | undefined;
    if (submodules) {
      const url = submoduleUrl.exec(content)?.[1];
      match = url === undefined ? undefined : { kind: "submodule", url };
    } else if (dependency !== undefined) {
      const url = dependency.pattern.exec(content)?.[1];
      match = url === undefined ? undefined : { kind: "dependency", url };
    } else if (commandFile.test(path)) {
      const url = gitCommand.exec(content)?.[1];
      match = url === undefined ? undefined : { kind: "command", url };
    }
    if (match !== undefined && !localHost.test(match.url)) {
      found.push({ line, ...match });
    }
  }
  return found;
}

const phrases: Record<Kind, string> = {
  command: "fetches code with Git",
  submodule: "adds a Git submodule",
  dependency: "installs a Git dependency"
};

export const insecureGitSourceRule: Rule = {
  id: "insecure-git-source",
  description:
    "Flags code fetched over Git without encryption: `git clone`, `fetch`, `pull`, and `submodule add` with `http://` or `git://` URLs in scripts, Dockerfiles, and CI, submodules in `.gitmodules`, and Git dependencies in `package.json`, Gemfiles, `Cargo.toml`, and Terraform module sources.",
  run({ files, config }) {
    if (!config.rules.insecureGitSource.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (file.patch === undefined || ciOrTestSetup.test(file.path) || isTestDataPath(file.path) || testGlobs.some((glob) => minimatch(file.path, glob))) {
        return [];
      }

      const found = findings(file.path, patchLines(file.patch));
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      const schemes = [...new Set(found.map(({ url }) => `\`${/^(?:git\+)?(\w+):/.exec(url)?.[1] ?? "http"}://\``))];
      // A submodule is pinned to a commit, which Git checks by its hash; the other forms fetch a
      // branch or tag that whoever is in the middle can replace.
      const pinned = kinds.every((kind) => kind === "submodule");
      return [
        {
          ruleId: "insecure-git-source",
          title: "Code fetched over unencrypted Git",
          severity: pinned ? ("warning" as const) : ("high" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the change ${listOf(kinds.map((kind) => phrases[kind]))} over ${listOf(schemes)}, which neither encrypts the connection nor proves who the server is. ${pinned ? "Git still checks the pinned commit by its hash, but anyone on the network path can read the code and block or stall the update" : "Anyone on the network path, such as a shared Wi-Fi, a compromised router, or a hostile mirror, can hand back different code, which then runs in your build or app"}.`,
          recommendation:
            "Use `https://` or `ssh://` URLs, such as `https://github.com/owner/repo.git`. For dependencies, pin a commit or tag as well. To catch old URLs everywhere, set `git config --global url.\"https://\".insteadOf git://`."
        }
      ];
    });
  }
};
