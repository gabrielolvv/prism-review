import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

// Container files, sudoers files copied into images, and the scripts that build or start images.
const containerFile = /(?:^|\/)(?:Dockerfile[^/]*|Containerfile[^/]*|[^/]*\.dockerfile)$/i;
const sudoersFile = /(?:^|\/)(?:sudoers(?:\.d\/[^/]+)?|[^/]*sudoers[^/]*)$/i;
const imageScript = /(?:^|\/)(?:[^/]*(?:docker|container|image)[^/]*\/[^/]*|entrypoint[^/]*|docker-entrypoint[^/]*)\.(?:sh|bash)$|(?:^|\/)entrypoint[^/]*$/i;
// Development containers and local setups, where a developer is the only user and needs to install
// tools, and tests and examples.
const devOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|local|dev|development|devcontainer|devbox|workspace)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?|\.devcontainer|\.gitpod)\/|(?:^|\/)\.gitpod\.Dockerfile$/i;
const commentLine = /^\s*(?:#|\/\/)/;

// `user ALL=(ALL) NOPASSWD: ALL`, or a group with `%`, as written to `/etc/sudoers` or a file in
// `/etc/sudoers.d`.
const grant = /(?:^|[\s"'>\/])(%?[\w.${}-]+)\s+ALL\s*=\s*(?:\([^)\n]{0,40}\)\s*)?NOPASSWD\s*:\s*ALL\b/;
const anyGrant = /\bNOPASSWD\s*:\s*ALL\b/;
// Grantees whose images are not services: root, which needs no grant, the users CI systems run build
// jobs as, such as CircleCI's and Jenkins's, and the users of development and teaching environments
// and virtual machines.
const nonServiceUser =
  /^%?(?:root|circleci|semaphore|jenkins|runner|gitlab-runner|buildkite(?:-agent)?|github|actions|builder|build|packager|ci|developer|dev|devel|vscode|coder|gitpod|codespace|learner|student|tester|testuser|pentester|vagrant)$/i;

// `sed` substitutions, whose replacement is the text `/etc/sudoers` ends up with.
const sedSubstitution = /\bs([\/|#,@])((?:\\.|(?!\1)[^\\])*)\1((?:\\.|(?!\1)[^\\])*)\1/g;
function written(content: string): string {
  if (!/\bsed\b/.test(content) || content.length > 2000) {
    return content;
  }
  return [...content.matchAll(sedSubstitution)].map((match) => ` ${match[3] ?? ""}`).join("\n");
}

export const passwordlessSudoRule: Rule = {
  id: "passwordless-sudo",
  description:
    "Warns about container images that give a user or group passwordless `sudo` for every command, `NOPASSWD: ALL`, which lets anyone who runs code as that user become root in the container.",
  run({ files, config }) {
    if (!config.rules.passwordlessSudo.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !(containerFile.test(file.path) || sudoersFile.test(file.path) || imageScript.test(file.path)) ||
        file.patch === undefined ||
        devOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found: Array<{ line: number; grantee?: string }> = [];
      for (const { line, content: raw, added } of patchLines(file.patch)) {
        const content = written(raw);
        if (!added || commentLine.test(raw) || !anyGrant.test(content)) {
          continue;
        }
        const grantee = grant.exec(content)?.[1];
        if (grantee !== undefined && nonServiceUser.test(grantee)) {
          continue;
        }
        found.push({ line, grantee });
      }
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const grantees = [...new Set(found.map(({ grantee }) => grantee).filter((name): name is string => name !== undefined && !/[${}]/.test(name)))];
      const who =
        grantees.length === 0
          ? "a user"
          : listOf(
              grantees.map((name) =>
                name === "ALL" ? "every user" : name.startsWith("%") ? `the \`${name.slice(1)}\` group` : `the \`${name}\` user`
              )
            );
      return [
        {
          ruleId: "passwordless-sudo",
          title: "Passwordless sudo in a container image",
          severity: "warning" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "give" : "gives"} ${who} \`sudo\` for every command without a password. Running the image as a non-root user then protects nothing: anyone who gets code running as that user, through a bug in the app or a compromised dependency, can become root in the container with \`sudo\`, read and change everything in it, and attack the host from there.`,
          recommendation:
            "Install packages and fix permissions as root in the Dockerfile, then switch to the non-root `USER` without `sudo`. If the app needs one privileged command at run time, allow only that command, or give the container the one Linux capability it needs instead."
        }
      ];
    });
  }
};
