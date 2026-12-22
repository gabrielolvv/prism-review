import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { longLivedSignedUrlRule } from "../../src/rules/long-lived-signed-url.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return longLivedSignedUrlRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testLongLivedSignedUrlReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("app/storage.py", ["def share_link(key):", "    return s3.generate_presigned_url(", "        \"get_object\",", "        Params={\"Bucket\": BUCKET, \"Key\": key},", "        ExpiresIn=604800,", "    )"])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Long-lived signed URL");
  assert.deepEqual(finding?.lines, [5]);
  assert.equal(
    finding?.message,
    "Line 5 signs a URL that stays valid for 7 days. Anyone who gets the link, from a log, a browser history, a forwarded email, or a chat, can use it without logging in until it expires."
  );

  const [azure] = findings([
    added("app/blobs.py", ["sas = generate_blob_sas(", "    account_name=ACCOUNT,", "    account_key=KEY,", "    permission=BlobSasPermissions(read=True),", "    expiry=datetime.utcnow() + timedelta(days=365),", ")"])
  ]);
  assert.equal(azure?.severity, "high");
  assert.match(azure?.message ?? "", /valid for 1 year\..*rotating that key/);
}

export function testLongLivedSignedUrlReadsEachSdk(): void {
  const cases: Array<[string, string[]]> = [
    ["src/files.ts", ["const url = await getSignedUrl(client, new GetObjectCommand({ Bucket, Key }), { expiresIn: 60 * 60 * 24 * 7 });"]],
    ["src/files.js", ["const url = s3.getSignedUrl('getObject', {", "  Bucket: bucket,", "  Key: key,", "  Expires: 172800,", "});"]],
    ["scripts/share.sh", ["aws s3 presign s3://acme-reports/q3.pdf --expires-in 604800"]],
    ["app/gcs.py", ["url = blob.generate_signed_url(version=\"v4\", expiration=datetime.timedelta(days=7), method=\"GET\")"]],
    ["internal/store/s3.go", ["url, err := client.PresignedGetObject(ctx, bucket, key, 7*24*time.Hour, nil)"]],
    ["src/main/java/Links.java", ["        .signatureDuration(Duration.ofDays(7))", "        .getObjectRequest(request).build(); presigner.presignGetObject(presign);"]],
    ["Services/Blobs.cs", ["var sas = new BlobSasBuilder { BlobContainerName = container, ExpiresOn = DateTimeOffset.UtcNow.AddYears(2) };"]],
    ["app/models/report.rb", ["  report.file.presigned_url(:get, expires_in: 604800)"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testLongLivedSignedUrlSkipsShortLinksAndOtherSettings(): void {
  const cases: Array<[string, string[]]> = [
    ["app/storage.py", ["url = s3.generate_presigned_url(\"get_object\", Params=params, ExpiresIn=900)"]],
    ["src/files.ts", ["const url = await getSignedUrl(client, command, { expiresIn: 3600 });"]],
    ["app/storage.py", ["url = s3.generate_presigned_url(\"get_object\", Params=params, ExpiresIn=86400)"]],
    // Long durations away from any signing call, such as a cache or a session.
    ["app/cache.py", ["CACHE_TTL = timedelta(days=30)", "cache.set(key, value, expires=604800)"]],
    ["app/storage.py", ["# url = s3.generate_presigned_url(\"get_object\", ExpiresIn=604800)"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testLongLivedSignedUrlSkipsTestsAndCanBeDisabled(): void {
  const lines = ["url = s3.generate_presigned_url(\"get_object\", Params=params, ExpiresIn=604800)"];
  assert.deepEqual(findings([added("tests/test_storage.py", lines)]), []);
  assert.deepEqual(findings([added("examples/storage.py", lines)]), []);
  assert.deepEqual(findings([added("venv/lib/python3.12/site-packages/storages/s3.py", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { longLivedSignedUrl: { enabled: false } } });
  assert.deepEqual(findings([added("app/storage.py", lines)], config), []);
}
