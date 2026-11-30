import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

const infraFile = /\.(?:tf|tf\.json|sh|bash|ya?ml|ps1)$|(?:^|\/)(?:Dockerfile[^/]*|Makefile)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|\/\/|\*)/;

// The scope that lets a VM's token call every Google Cloud API its service account can.
const fullScope = /["']?(?:https:\/\/www\.googleapis\.com\/auth\/)?cloud-platform["']?/;
// Compute Engine's default service account, which projects grant Editor unless an organization policy stops it.
const defaultAccount = /-compute@developer\.gserviceaccount\.com|google_compute_default_service_account/;

// The lines of the block that starts at `index`, by brace depth.
function blockAt(lines: PatchLine[], index: number): PatchLine[] {
  const block: PatchLine[] = [];
  let depth = 0;
  for (const line of lines.slice(index, index + 40)) {
    if (block.length > 0 && line.startsHunk) {
      break;
    }
    block.push(line);
    depth += (line.content.match(/\{/g)?.length ?? 0) - (line.content.match(/\}/g)?.length ?? 0);
    if (depth <= 0) {
      break;
    }
  }
  return block;
}

function terraformFindings(lines: PatchLine[]): number[] {
  const found: number[] = [];
  lines.forEach(({ content }, index) => {
    // `service_account { email, scopes }` on instances and templates, and `node_config { service_account, oauth_scopes }` on GKE.
    const instanceAccount = /^\s*service_account\s*\{/.test(content);
    const nodeConfig = /^\s*node_config\s*\{/.test(content);
    if (!instanceAccount && !nodeConfig) {
      return;
    }
    const block = blockAt(lines, index);
    const scope = block.find(({ content: text }) => /\b(?:oauth_)?scopes\s*=/.test(text) && fullScope.test(text)) ?? block.find(({ content: text }) => /^\s*["']https:\/\/www\.googleapis\.com\/auth\/cloud-platform["']/.test(text) || /^\s*["']cloud-platform["']/.test(text));
    if (scope === undefined || commentLine.test(scope.content)) {
      return;
    }
    const account = block.find(({ content: text }) => (instanceAccount ? /^\s*email\s*=/ : /^\s*service_account\s*=/).test(text));
    const usesDefault = account === undefined || defaultAccount.test(account.content);
    if (usesDefault && (block[0]?.added === true || scope.added || account?.added === true)) {
      found.push(scope.line);
    }
  });
  return found;
}

function commandFindings(lines: PatchLine[]): number[] {
  return lines
    .filter(
      ({ content, added }) =>
        added &&
        !commentLine.test(content) &&
        /\bgcloud\s+(?:beta\s+)?(?:compute\s+(?:instances|instance-templates)\s+create|container\s+(?:clusters|node-pools)\s+create)\b/.test(content) &&
        /--scopes[=\s]+["']?[^\s"']*cloud-platform/.test(content) &&
        (!/--service-account[=\s]/.test(content) || defaultAccount.test(content))
    )
    .map(({ line }) => line);
}

export const gcpDefaultServiceAccountRule: Rule = {
  id: "gcp-default-service-account",
  description:
    "Warns about Google Cloud VMs and GKE nodes that run as Compute Engine's default service account with the `cloud-platform` scope, in Terraform and `gcloud` commands, which gives anyone who takes over the machine the project's Editor role.",
  run({ files, config }) {
    if (!config.rules.gcpDefaultServiceAccount.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !infraFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const found = /\.tf(?:\.json)?$/i.test(file.path) ? terraformFindings(lines) : commandFindings(lines);
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found)].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      return [
        {
          ruleId: "gcp-default-service-account",
          title: "VM runs as the default service account with full access",
          severity: "warning" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "give" : "gives"} VMs or GKE nodes Compute Engine's default service account with the \`cloud-platform\` scope. Projects grant that account Editor unless an organization policy stops it, so anyone who runs code on the machine, or reaches its metadata server through a server-side request forgery, gets a token that can change almost everything in the project.`,
          recommendation:
            "Create a service account for each workload with only the roles it needs and set it with `email` or `service_account`, or `--service-account`. Keep the `cloud-platform` scope with that account, since IAM then limits it, or narrow the scopes when you must use the default account. On GKE, prefer Workload Identity for pods."
        }
      ];
    });
  }
};
