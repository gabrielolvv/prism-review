import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

const iacFile = /\.(?:tf|tf\.json|ya?ml|json|template|[cm]?[jt]s|py|go|cs|java)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|__tests__|spec|mocks?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|\/\/|\*|\/\*)/;

// Guest access on a Cognito identity pool, in Terraform, CloudFormation, the CDK, and Amplify.
const guestAccess =
  /\ballow_unauthenticated_identities\s*=\s*(?:true|True)\b|["']?[Aa]llowUnauthenticatedIdentities["']?\s*:\s*["']?(?:true|True|TRUE)\b/;
// Policies for the guest role that allow every action, or every action of a data service.
const broadAction = /["']?(?:Action|actions)["']?\s*[:=]\s*\[?\s*["'](?:\*|s3:\*|dynamodb:\*|lambda:\*|iot:\*|kinesis:\*|sqs:\*|sns:\*|execute-api:\*)["']/i;

export const cognitoGuestAccessRule: Rule = {
  id: "cognito-guest-access",
  description:
    "Warns about Amazon Cognito identity pools with guest access, `allow_unauthenticated_identities`, which give anyone with the pool's ID AWS credentials for its unauthenticated role.",
  run({ files, config }) {
    if (!config.rules.cognitoGuestAccess.enabled) {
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

      const lines = patchLines(file.patch);
      const lineNumbers = lines.filter(({ content, added }) => added && !commentLine.test(content) && guestAccess.test(content)).map(({ line }) => line);
      if (lineNumbers.length === 0) {
        return [];
      }

      const broad = lines.some(({ content }) => !commentLine.test(content) && broadAction.test(content));
      const { text, plural } = describeLines(lineNumbers);
      return [
        {
          ruleId: "cognito-guest-access",
          title: "Cognito identity pool open to guests",
          severity: broad ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "turn" : "turns"} on guest access for a Cognito identity pool. Anyone with the pool's ID, which ships in every client app, can get AWS credentials for its unauthenticated role without signing in, and do whatever that role allows${broad ? ". A policy in this file allows every action of a service, so guests may read and write all of its data" : ""}.`,
          recommendation:
            "Turn guest access off unless the app needs it before sign-in. If it does, give the unauthenticated role only the actions and resources guests need, such as `mobiletargeting:PutEvents` for analytics or `s3:GetObject` on one public prefix, never wildcards, and keep data behind the authenticated role."
        }
      ];
    });
  }
};
