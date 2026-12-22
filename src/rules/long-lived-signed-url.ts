import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

const codeFile = /\.(?:py|[cm]?[jt]sx?|go|java|kt|cs|rb|php|sh|bash|ya?ml)$/i;
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|__tests__|spec|mocks?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\/|\.(?:test|spec)\.[cm]?[jt]sx?$|_test\.(?:py|go)$/i;
const commentLine = /^\s*(?:#|\/\/|\*|\/\*)/;
// Installed packages committed with the code, such as a virtualenv's `site-packages`.
const installedPackages = /(?:^|\/)(?:site-packages|dist-packages|\.?venv[^/]*|virtualenvs?|vendor|third_party|node_modules)\//i;

const day = 24 * 60 * 60;
const week = 7 * day;

// Calls that sign a URL: S3 presigning in each SDK and the CLI, Google Cloud Storage signed URLs, and
// Azure shared access signatures.
const signingCall =
  /\b(?:generate_presigned_url|generate_presigned_post|presigned_url|presigned_post|getSignedUrl(?:Promise)?|createPresignedPost|Presigned(?:Get|Put|Head|Post)Object|Presign(?:Get|Put)Object|presign(?:Get|Put)Object|PresignGetObject|s3\s+presign|generate_signed_url|generateSignedUrl|signedUrl|generate_(?:blob|container|account|file|share|queue)_sas|generate(?:Blob|Account|Container)SASQueryParameters|generateSasUrl|GetSasUri|GenerateSasUri|GenerateUserDelegationSas|BlobSasBuilder|SharedAccessBlobPolicy)\b/;
const azureCall = /\b(?:generate_(?:blob|container|account|file|share|queue)_sas|generate(?:Blob|Account|Container)SASQueryParameters|generateSasUrl|GetSasUri|GenerateSasUri|BlobSasBuilder|SharedAccessBlobPolicy)\b/;

// A product of whole numbers, such as `604800` or `60 * 60 * 24 * 7`.
function product(expression: string): number | undefined {
  const factors = expression.split("*").map((part) => part.replace(/[()\s]/g, ""));
  if (factors.length === 0 || factors.some((factor) => !/^\d+$/.test(factor))) {
    return undefined;
  }
  return factors.reduce((total, factor) => total * Number(factor), 1);
}

const unitSeconds: Record<string, number> = { weeks: week, days: day, hours: 3600, minutes: 60, seconds: 1 };

// The seconds a line sets a signed URL to last, in the forms each SDK takes.
function seconds(content: string): number | undefined {
  // S3: `ExpiresIn=604800`, `expiresIn: 60 * 60 * 24 * 7`, `Expires: 604800`, `expires_in: 604800`, and
  // the CLI's `--expires-in 604800`.
  const literal = /\b(?:ExpiresIn|expiresIn|expires_in|Expires|expires|expiry_seconds|expiration_seconds)["']?\s*[:=]\s*([\d\s*()]{1,40}?)\s*(?:[,)}\n]|$)|--expires-in[=\s]+(\d+)/.exec(content);
  if (literal !== null) {
    const value = product(literal[1] ?? literal[2] ?? "");
    if (value !== undefined) {
      return value;
    }
  }
  // Python's `timedelta(days=7)`, also with weeks, hours, minutes, and seconds.
  const delta = /\btimedelta\(([^)]{1,120})\)/.exec(content);
  if (delta !== null) {
    let total = 0;
    for (const [, unit, amount] of (delta[1] ?? "").matchAll(/\b(weeks|days|hours|minutes|seconds)\s*=\s*(\d+)/g)) {
      total += Number(amount) * (unitSeconds[unit ?? "seconds"] ?? 0);
    }
    if (total > 0) {
      return total;
    }
  }
  // Go's `7 * 24 * time.Hour`, Java's `Duration.ofDays(7)`, and C#'s `AddDays(7)` and `TimeSpan.FromDays(7)`.
  const go = /\b((?:\d+\s*\*\s*)+)time\.(Hour|Minute|Second)\b|\btime\.(Hour|Minute|Second)\s*((?:\*\s*\d+\s*)+)/.exec(content);
  if (go !== null) {
    const factor = product((go[1] ?? go[4] ?? "").replace(/^\s*\*|\*\s*$/g, "")) ?? 1;
    const unit = { Hour: 3600, Minute: 60, Second: 1 }[(go[2] ?? go[3]) as "Hour" | "Minute" | "Second"];
    return factor * unit;
  }
  const javaOrDotnet = /\b(?:Duration\.of|TimeSpan\.From|Add)(Days|Hours|Minutes|Months|Years)\((\d+)\)/.exec(content);
  if (javaOrDotnet !== null) {
    const unit = { Days: day, Hours: 3600, Minutes: 60, Months: 30 * day, Years: 365 * day }[javaOrDotnet[1] as "Days"];
    return Number(javaOrDotnet[2]) * unit;
  }
  return undefined;
}

function duration(value: number): string {
  if (value >= 365 * day) {
    const years = Math.round(value / (365 * day));
    return `${years} year${years === 1 ? "" : "s"}`;
  }
  const days = Math.round(value / day);
  return `${days} day${days === 1 ? "" : "s"}`;
}

export const longLivedSignedUrlRule: Rule = {
  id: "long-lived-signed-url",
  description:
    "Warns about signed URLs that stay valid for more than a day: S3 presigned URLs, Google Cloud Storage signed URLs, and Azure shared access signatures, whose links work for anyone who gets them until they expire.",
  run({ files, config }) {
    if (!config.rules.longLivedSignedUrl.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !codeFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        installedPackages.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const found: Array<{ line: number; seconds: number; azure: boolean }> = [];
      lines.forEach(({ line, content, added }, index) => {
        if (!added || commentLine.test(content) || content.length > 2000) {
          return;
        }
        const value = seconds(content);
        if (value === undefined || value <= day) {
          return;
        }
        // The signing call on this line, up to ten lines above it, or six below, where the options are built.
        const nearby = lines.slice(Math.max(0, index - 10), index + 7).map((entry) => entry.content);
        if (!nearby.some((text) => signingCall.test(text))) {
          return;
        }
        found.push({ line, seconds: value, azure: nearby.some((text) => azureCall.test(text)) });
      });
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text, plural } = describeLines(lineNumbers);
      const longest = Math.max(...found.map((entry) => entry.seconds));
      const azure = found.some((entry) => entry.azure);
      return [
        {
          ruleId: "long-lived-signed-url",
          title: "Long-lived signed URL",
          severity: longest > week ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "sign URLs" : "signs a URL"} that ${plural ? "stay" : "stays"} valid for ${plural ? "up to " : ""}${duration(longest)}. Anyone who gets the link, from a log, a browser history, a forwarded email, or a chat, can use it without logging in until it expires${azure ? ", and a shared access signature made with the account key can only be revoked by rotating that key" : ""}.`,
          recommendation:
            "Sign URLs for minutes, not days: 5 to 15 minutes is enough for a download or upload that starts right away. Sign a fresh URL each time a user asks, behind your own authorization check. On Azure, prefer user delegation SAS or a stored access policy, which can be revoked."
        }
      ];
    });
  }
};
