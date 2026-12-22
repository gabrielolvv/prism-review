import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "provider" | "poolWide";
type Found = { line: number; kind: Kind; issuer?: string };

const configFile = /\.(?:tf|tf\.json|hcl|ya?ml|json|sh|bash|[cm]?[jt]s|py|go)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|\/\/|\*|\/\*)/;
// Vendored packages and API reference documents that describe these resources.
const vendoredPath = /(?:^|\/)(?:site-packages|node_modules|vendor|discovery_cache|\.terraform)\//;
const documentationLine = /^\s*["']?description["']?\s*:|`principalSet:/;

// Issuers that sign tokens for every repository, project, or organization on a shared CI service.
const issuers: Array<{ name: string; pattern: RegExp }> = [
  { name: "GitHub Actions", pattern: /https:\/\/token\.actions\.githubusercontent\.com\b/ },
  { name: "GitLab.com", pattern: /https:\/\/gitlab\.com\/?["'\s]/ },
  { name: "HCP Terraform", pattern: /https:\/\/app\.terraform\.io\b/ },
  { name: "CircleCI", pattern: /https:\/\/oidc\.circleci\.com\/org\// },
  { name: "Buildkite", pattern: /https:\/\/agent\.buildkite\.com\b/ }
];
// A Workload Identity pool provider, in Terraform, gcloud, Config Connector, and Pulumi.
const providerMarker = /\bgoogle_iam_workload_identity_pool_provider\b|\bworkload-identity-pools\s+providers\s+(?:create|update)-oidc\b|\bIAMWorkloadIdentityPoolProvider\b|\bWorkloadIdentityPoolProvider\b/;
const terraformProvider = /^\s*resource\s+"google_iam_workload_identity_pool_provider"/;
// A condition that limits tokens to your own repositories, owner, projects, or workspaces. Conditions
// span lines in heredocs and `join` calls, so the claim can follow the keyword anywhere in the block.
const conditionKeyword = /\battribute_condition\b|\battributeCondition\b|--attribute-condition\b/i;
// A condition set from a variable or another module, which this file cannot read: Terraform and Pulumi
// inputs, and shell variables passed to gcloud.
const conditionFromElsewhere =
  /(?:\battribute_condition\b|\battributeCondition\b)\s*[:=]\s*["']?(?:var\.|local\.|module\.|each\.|lookup\(|try\(|\$\{(?:var|local|module|each)\.|args\.|props\.|config\.|self\.|input\.)|--attribute-condition[=\s]+["']?\$/i;
const restrictiveCondition =
  /(?:assertion\.(?:repository|repository_owner|repository_id|repository_owner_id|namespace_path|namespace_id|project_path|project_id|terraform_organization_name|terraform_organization_id|terraform_workspace_name|terraform_workspace_id|sub|job_workflow_ref|workflow_ref|oidc\.circleci\.com\/project-id|organization_slug|pipeline_slug)|attribute\.(?:repository|repository_owner|namespace_path|project_path|terraform_organization_name|organization))\b/;

function restricted(text: string): boolean {
  const keyword = conditionKeyword.exec(text);
  return keyword !== null && (restrictiveCondition.test(text.slice(keyword.index)) || conditionFromElsewhere.test(text));
}
// A binding that lets every identity in a pool act as a service account.
const poolWide = /principalSet:\/\/iam\.googleapis\.com\/projects\/[^/"'\s]+\/locations\/global\/workloadIdentityPools\/[^/"'\s]+\/\*/;

// The lines of the Terraform block that starts at `index`, by brace depth.
function blockAt(lines: PatchLine[], index: number): PatchLine[] {
  const block: PatchLine[] = [];
  let depth = 0;
  for (const line of lines.slice(index, index + 60)) {
    if (block.length > 0 && line.startsHunk) {
      break;
    }
    block.push(line);
    depth += (line.content.match(/\{/g)?.length ?? 0) - (line.content.match(/\}/g)?.length ?? 0);
    if (depth <= 0 && block.length > 1) {
      break;
    }
  }
  return block;
}

// gcloud commands continue over lines that end in a backslash.
function logicalText(lines: PatchLine[]): string {
  return lines.map(({ content }) => content.replace(/\\\s*$/, " ")).join("\n").replace(/ \n/g, " ");
}

function providers(lines: PatchLine[]): Found[] {
  const found: Found[] = [];
  const terraformBlocks = lines.flatMap((line, index) => (terraformProvider.test(line.content) ? [blockAt(lines, index)] : []));
  // Each Terraform provider on its own, and everything else by the whole file.
  const groups = terraformBlocks.length > 0 ? terraformBlocks : [lines];
  for (const group of groups) {
    const text = logicalText(group);
    if (!providerMarker.test(text) || restricted(text)) {
      continue;
    }
    for (const { line, content, added } of group) {
      if (!added || commentLine.test(content) || documentationLine.test(content)) {
        continue;
      }
      const issuer = issuers.find(({ pattern }) => pattern.test(`${content} `));
      if (issuer !== undefined) {
        found.push({ line, kind: "provider", issuer: issuer.name });
      }
    }
  }
  return found;
}

export const gcpWorkloadIdentityTrustRule: Rule = {
  id: "gcp-workload-identity-trust",
  description:
    "Flags Google Cloud Workload Identity pool providers that trust GitHub Actions, GitLab.com, HCP Terraform, CircleCI, or Buildkite tokens without an attribute condition that names your repositories or organization, and warns about bindings that let every identity in a pool impersonate a service account.",
  run({ files, config }) {
    if (!config.rules.gcpWorkloadIdentityTrust.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !configFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        vendoredPath.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const found = providers(lines);
      // Pools for other clouds or your own identity provider only hold your identities, and a pool whose
      // provider limits who gets in is safe to bind whole, so only a CI pool without that limit counts.
      const fileText = logicalText(lines);
      const ciPool = issuers.some(({ pattern }) => pattern.test(fileText)) || /workloadIdentityPools\/[^/"'\s]*(?:github|gitlab|gha|actions|terraform|tfc|circleci|buildkite)[^/"'\s]*\/\*/i.test(fileText);
      if (ciPool && !restricted(fileText)) {
        for (const { line, content, added } of lines) {
          if (added && !commentLine.test(content) && !documentationLine.test(content) && poolWide.test(content)) {
            found.push({ line, kind: "poolWide" });
          }
        }
      }
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const names = [...new Set(found.flatMap(({ issuer }) => (issuer === undefined ? [] : [issuer])))];
      const parts = [
        ...(names.length > 0
          ? [`trusts ${listOf(names)} tokens in a Workload Identity pool without an attribute condition that names your repositories or organization, though the service signs tokens for every one of its users`]
          : []),
        ...(found.some(({ kind }) => kind === "poolWide") ? ["lets every identity in a Workload Identity pool impersonate a service account"] : [])
      ];
      return [
        {
          ruleId: "gcp-workload-identity-trust",
          title: "Workload Identity open to other repositories",
          severity: names.length > 0 ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the change ${listOf(parts)}. Anyone who can run a pipeline there, in any repository, can exchange its token for your service account's Google Cloud credentials.`,
          recommendation:
            "Set an `attribute_condition` that names your own owner and repository, such as `assertion.repository_owner == 'acme' && assertion.repository == 'acme/deploy'`, or the GitLab project path or HCP Terraform organization. Bind service accounts to one repository with `principalSet://.../attribute.repository/acme/deploy`, not the whole pool."
        }
      ];
    });
  }
};
