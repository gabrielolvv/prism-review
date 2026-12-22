import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { deployedPath, deploymentFile, developmentOrExample, isLocalStack } from "./deployment-paths.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "docker" | "verdaccio" | "pypiserver" | "chartmuseum";
type Found = { line: number; kind: Kind };

const commentLine = /^\s*(?:#|\/\/|;)/;

// Docker's registry, with no `REGISTRY_AUTH` in the file, unless it only mirrors another registry,
// which makes it read-only.
const dockerRegistry = /\b(?:image|repository)["']?\s*:\s*["']?(?:docker\.io\/)?(?:library\/)?(?:registry|distribution\/distribution)(?::[\w.-]+)?["']?\s*$/;
const dockerAuth = /\bREGISTRY_AUTH\b|^\s*auth\s*:\s*$|\bhtpasswd\b|\bREGISTRY_PROXY_REMOTEURL\b|^\s*proxy\s*:\s*$/m;
// Verdaccio letting anyone, or anyone who signs up, publish packages. Monorepos run Verdaccio on the
// developer's machine or in CI to test publishing, so its configs count only under a deployment path.
const verdaccioPublish = /^\s*publish\s*:\s*["']?\$(?:all|anonymous)\b/;
const verdaccioContext = /\bverdaccio\b|^\s*packages\s*:\s*$|^\s*uplinks\s*:\s*$/im;
// pypiserver with authentication turned off for uploads: `-a .` or `--authenticate .`, or `-P .`.
const pypiserverOpen = /\bpypi-server\b[^\n]{0,200}?(?:\s-a\s+["']?\.["']?(?:\s|$)|\s--authenticate[=\s]+["']?\.["']?(?:\s|$)|\s-P\s+["']?\.["']?(?:\s|$)|\s--passwords[=\s]+["']?\.["']?(?:\s|$))|\bpypiserver\b[^\n]{0,200}?(?:\s-a\s+["']?\.["']?(?:\s|$)|\s--authenticate[=\s]+["']?\.["']?(?:\s|$))/;
const pypiserverArgs = /^\s*-\s*["']?(?:-a|--authenticate|-P|--passwords)["']?\s*$/;
const dotArgument = /^\s*-\s*["']?\.["']?\s*$/;
// ChartMuseum with its upload API on and no login.
const chartmuseumImage = /\b(?:image|repository)["']?\s*:\s*["']?(?:ghcr\.io\/helm\/chartmuseum|chartmuseum\/chartmuseum|helm\/chartmuseum)\b/;
const chartmuseumProtected = /\b(?:BASIC_AUTH_USER|BASIC_AUTH_PASS|BEARER_AUTH|AUTH_REALM)\b|\bDISABLE_API["']?\s*[:=]\s*["']?(?:true|1)\b|--basic-auth-user\b|--disable-api\b/;

// The ChartMuseum chart turns the upload API off unless its values set `DISABLE_API: false`.
const helmValues = /(?:^|\/)values[^/]*\.ya?ml$/i;
const apiEnabled = /\bDISABLE_API["']?\s*:\s*["']?false\b/;

function registries(path: string, lines: PatchLine[]): Found[] {
  const text = lines.map(({ content }) => content).join("\n");
  const found: Found[] = [];
  lines.forEach(({ line, content, added }, index) => {
    if (!added || commentLine.test(content)) {
      return;
    }
    if (dockerRegistry.test(content) && !dockerAuth.test(text)) {
      found.push({ line, kind: "docker" });
    } else if (verdaccioPublish.test(content) && verdaccioContext.test(text) && deployedPath.test(path)) {
      found.push({ line, kind: "verdaccio" });
    } else if (pypiserverOpen.test(content)) {
      found.push({ line, kind: "pypiserver" });
    } else if (pypiserverArgs.test(content) && dotArgument.test(lines[index + 1]?.content ?? "") && /\bpypi(?:-)?server\b/.test(text)) {
      // Exec-form arrays and Compose `command:` lists put the flag and its `.` on separate lines.
      found.push({ line, kind: "pypiserver" });
    } else if (chartmuseumImage.test(content) && !chartmuseumProtected.test(text) && (!helmValues.test(path) || apiEnabled.test(text))) {
      found.push({ line, kind: "chartmuseum" });
    }
  });
  return found;
}

const phrases: Record<Kind, string> = {
  docker: "runs Docker's registry without `REGISTRY_AUTH`, so anyone can push images",
  verdaccio: "lets anyone publish to Verdaccio with `publish: $all` or `$anonymous`",
  pypiserver: "turns pypiserver's authentication off with `-a .`, so anyone can upload packages",
  chartmuseum: "runs ChartMuseum with its upload API on and no login"
};

export const openPackageRegistryRule: Rule = {
  id: "open-package-registry",
  description:
    "Flags self-hosted registries that let anyone publish: Docker's registry without `REGISTRY_AUTH`, Verdaccio with `publish: $all` or `$anonymous`, pypiserver with `-a .`, and ChartMuseum with its API on and no login, so anyone who reaches them can replace the images and packages builds pull.",
  run({ files, config }) {
    if (!config.rules.openPackageRegistry.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !(deploymentFile.test(file.path) || /\.(?:sh|bash)$/i.test(file.path)) ||
        file.patch === undefined ||
        developmentOrExample.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      if (isLocalStack(file.path, lines.map(({ content }) => content).join("\n"))) {
        return [];
      }
      const found = registries(file.path, lines);
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      return [
        {
          ruleId: "open-package-registry",
          title: "Package registry anyone can publish to",
          severity: "high" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the change ${listOf(kinds.map((kind) => phrases[kind]))}. Whoever reaches it can replace an image, package, or chart your builds and clusters pull with their own, which then runs with their access.`,
          recommendation:
            "Require a login to publish: `REGISTRY_AUTH: htpasswd` or a token service for Docker's registry, `publish: $authenticated` or a named group in Verdaccio, an htpasswd file with `-a update,download` and `-P` in pypiserver, and `BASIC_AUTH_USER` and `BASIC_AUTH_PASS` or bearer auth in ChartMuseum. Keep the registry behind TLS on a private network."
        }
      ];
    });
  }
};
