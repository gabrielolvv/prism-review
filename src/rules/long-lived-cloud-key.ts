import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Cloud = "AWS access key" | "Google Cloud service account key" | "Azure application secret";
type Found = { line: number; cloud: Cloud };

const iacFile = /\.(?:tf|tf\.json|ya?ml|json|template|[cm]?[jt]s|py|go|cs|java)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|__tests__|spec)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|\/\/|\*|\/\*)/;

// Resources that create a key that does not expire, across Terraform, CloudFormation, the CDK, and Pulumi.
const creators: Array<{ cloud: Cloud; pattern: RegExp }> = [
  {
    cloud: "AWS access key",
    pattern:
      /^\s*resource\s+"aws_iam_access_key"|^\s*Type\s*:\s*["']?AWS::IAM::AccessKey\b|"Type"\s*:\s*"AWS::IAM::AccessKey"|\bnew\s+(?:aws\.)?iam\.(?:AccessKey|CfnAccessKey)\s*\(|\baws\.iam\.AccessKey\s*\(|\biam\.NewAccessKey\s*\(|\biam\.(?:AccessKey|CfnAccessKey)\s*\(\s*(?:self|scope|this)\b/
  },
  {
    cloud: "Google Cloud service account key",
    pattern: /^\s*resource\s+"google_service_account_key"|\bnew\s+gcp\.serviceaccount\.Key\s*\(|\bgcp\.serviceaccount\.Key\s*\(|\bserviceaccount\.NewKey\s*\(/
  },
  {
    cloud: "Azure application secret",
    pattern:
      /^\s*resource\s+"azuread_(?:application|service_principal)_password"|\bnew\s+azuread\.(?:ApplicationPassword|ServicePrincipalPassword)\s*\(|\bazuread\.(?:ApplicationPassword|ServicePrincipalPassword)\s*\(|\bazuread\.New(?:ApplicationPassword|ServicePrincipalPassword)\s*\(/
  }
];

export const longLivedCloudKeyRule: Rule = {
  id: "long-lived-cloud-key",
  description:
    "Warns about infrastructure code that creates cloud keys that do not expire: AWS access keys, Google Cloud service account keys, and Azure application secrets, in Terraform, CloudFormation, the CDK, and Pulumi.",
  run({ files, config }) {
    if (!config.rules.longLivedCloudKey.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !iacFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found: Found[] = [];
      for (const { line, content, added } of patchLines(file.patch)) {
        if (!added || commentLine.test(content)) {
          continue;
        }
        const creator = creators.find(({ pattern }) => pattern.test(content));
        if (creator !== undefined) {
          found.push({ line, cloud: creator.cloud });
        }
      }
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = found.map(({ line }) => line);
      const { text, plural } = describeLines(lineNumbers);
      const clouds = [...new Set(found.map(({ cloud }) => cloud))];
      return [
        {
          ruleId: "long-lived-cloud-key",
          title: "Long-lived cloud key created",
          severity: "warning" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "create" : "creates"} ${listOf(clouds.map((cloud) => `a${/^[AEIOU]/.test(cloud) ? "n" : ""} ${cloud}`))}, which stays valid for months or years: AWS and Google Cloud keys until someone revokes them, Azure secrets until their end date, two years by default. The secret is kept in the deployment's state, such as Terraform's state file, and usually copied into CI settings and laptops, where a leak goes unnoticed for as long as the key lives.`,
          recommendation:
            "Give workloads short-lived credentials instead: IAM roles and OIDC federation for CI on AWS, workload identity federation or attached service accounts on Google Cloud, and managed identities or federated credentials on Azure. If a key cannot be avoided, encrypt it in the state, with `pgp_key` for AWS, rotate it on a schedule, and set an end date on Azure secrets."
        }
      ];
    });
  }
};
