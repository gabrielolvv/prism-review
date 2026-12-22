import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

type Scope = "cluster" | "namespace";
type Found = { line: number; scope: Scope };

const policyFile = /\.(?:tf|tf\.json|hcl|json|ya?ml|template|[cm]?[jt]s|py|go|cs|java)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|__tests__|spec)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|\/\/|\*|\/\*)/;

// A role trusted through an EKS cluster's OIDC provider, which issues a token to every pod's
// service account: the provider's host, or the Terraform, CDK, and Pulumi names for it.
const eksProvider = /\boidc\.eks\.[\w-]+\.amazonaws\.com\b|\b(?:aws_iam_openid_connect_provider|oidc_provider(?:_arn|_url)?|OpenIdConnectProvider|cluster_oidc_issuer_url|oidcProvider|openIdConnectProvider|irsa)\b/i;
const webIdentity = /\bsts:AssumeRoleWithWebIdentity\b|\bOpenIdConnectPrincipal\b|\bFederatedPrincipal\b|\bWebIdentityPrincipal\b|\biam-role-for-service-accounts|\biam_role_for_service_accounts|\bassume_role_with_oidc|namespace_service_accounts/;
// CI providers that `ci-oidc-trust` reads.
const ciProvider = /token\.actions\.githubusercontent\.com|gitlab\.com|app\.terraform\.io|agent\.buildkite\.com/;

// A subject that lets every service account, or every one in a namespace, assume the role.
const clusterWildcard = /system:serviceaccount:\*(?:["'\s,\]]|$)|system:serviceaccount:\*:\*|["']\*:\*["']/;
const namespaceWildcard = /system:serviceaccount:[\w.-]+:\*(?=["'\s,\]]|$)|["'][\w.-]+:\*["']/;
// The audience and subject conditions.
const audienceCondition = /:aud\b|["']aud["']|\baudience\b/i;
const subjectCondition = /:sub\b|["']sub["']|\bsubject\b|namespace_service_accounts|system:serviceaccount:/i;

export const eksWildcardTrustRule: Rule = {
  id: "eks-wildcard-trust",
  description:
    "Flags AWS roles trusted through an EKS cluster's OIDC provider, IAM roles for service accounts, that any pod can assume: a trust policy that checks only the audience, a subject of `system:serviceaccount:*`, or `namespace_service_accounts = [\"*:*\"]`, and warns when a whole namespace can.",
  run({ files, config }) {
    if (!config.rules.eksWildcardTrust.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !policyFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const text = lines.map(({ content }) => content).join("\n");
      if (!eksProvider.test(text) || !webIdentity.test(text) || ciProvider.test(text)) {
        return [];
      }

      const found: Found[] = [];
      for (const { line, content, added } of lines) {
        if (!added || commentLine.test(content)) {
          continue;
        }
        if (clusterWildcard.test(content) && (/serviceaccount|namespace_service_accounts|:sub/.test(content) || /namespace_service_accounts/.test(text))) {
          found.push({ line, scope: "cluster" });
        } else if (namespaceWildcard.test(content) && (/system:serviceaccount:/.test(content) || /namespace_service_accounts/.test(content))) {
          found.push({ line, scope: "namespace" });
        }
      }
      // A trust policy that checks the token's audience but never its subject.
      if (found.length === 0 && !subjectCondition.test(text)) {
        const audience = lines.find(({ content, added }) => added && !commentLine.test(content) && audienceCondition.test(content) && /sts\.amazonaws\.com/.test(content));
        if (audience !== undefined) {
          found.push({ line: audience.line, scope: "cluster" });
        }
      }
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text: where, plural } = describeLines(lineNumbers);
      const cluster = found.some(({ scope }) => scope === "cluster");
      return [
        {
          ruleId: "eks-wildcard-trust",
          title: "EKS role any pod can assume",
          severity: cluster ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${where} ${plural ? "let" : "lets"} ${cluster ? "every service account in the EKS cluster" : "every service account in a namespace"} assume this IAM role through the cluster's OIDC provider. Kubernetes gives each pod a token for its service account, so any pod ${cluster ? "in the cluster" : "in that namespace"}, including one an attacker deploys or takes over, can trade its token for the role's AWS credentials.`,
          recommendation:
            "Name the exact service account in a `StringEquals` condition on `<provider>:sub`, such as `system:serviceaccount:payments:api`, next to the `<provider>:aud` check for `sts.amazonaws.com`. With the Terraform module, list `namespace:serviceaccount` pairs, never `*`. Or use EKS Pod Identity, which binds each role to one service account."
        }
      ];
    });
  }
};
