import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { gcpDefaultServiceAccountRule } from "../../src/rules/gcp-default-service-account.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return gcpDefaultServiceAccountRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

const instance = (...account: string[]) => ["resource \"google_compute_instance\" \"web\" {", "  name         = \"web\"", "  machine_type = \"e2-medium\"", "  service_account {", ...account.map((line) => `    ${line}`), "  }", "}"];

export function testGcpDefaultServiceAccountReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([added("infra/web.tf", instance("scopes = [\"cloud-platform\"]"))]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "VM runs as the default service account with full access");
  assert.deepEqual(finding?.lines, [5]);
  assert.equal(
    finding?.message,
    "Line 5 gives VMs or GKE nodes Compute Engine's default service account with the `cloud-platform` scope. Projects grant that account Editor unless an organization policy stops it, so anyone who runs code on the machine, or reaches its metadata server through a server-side request forgery, gets a token that can change almost everything in the project."
  );
}

export function testGcpDefaultServiceAccountReadsEachForm(): void {
  const cases: Array<[string, string[]]> = [
    ["infra/web.tf", instance("email  = \"123456789-compute@developer.gserviceaccount.com\"", "scopes = [\"https://www.googleapis.com/auth/cloud-platform\"]")],
    ["infra/web.tf", instance("email  = data.google_compute_default_service_account.default.email", "scopes = [\"cloud-platform\"]")],
    ["infra/gke.tf", ["resource \"google_container_node_pool\" \"pool\" {", "  node_config {", "    machine_type = \"e2-standard-4\"", "    oauth_scopes = [", "      \"https://www.googleapis.com/auth/cloud-platform\",", "    ]", "  }", "}"]],
    ["scripts/create-vm.sh", ["gcloud compute instances create web-1 --zone=us-central1-a --scopes=cloud-platform"]],
    ["scripts/create-gke.sh", ["gcloud container clusters create prod --scopes \"https://www.googleapis.com/auth/cloud-platform\" --num-nodes 3"]]
  ];
  for (const [path, lines] of cases) {
    assert.equal(findings([added(path, lines)]).length, 1, `${path}: ${lines.join(" | ")}`);
  }
}

export function testGcpDefaultServiceAccountSkipsDedicatedAccounts(): void {
  const cases: Array<[string, string[]]> = [
    // A dedicated service account, with full scopes that IAM then limits.
    ["infra/web.tf", instance("email  = google_service_account.web.email", "scopes = [\"cloud-platform\"]")],
    ["infra/gke.tf", ["  node_config {", "    service_account = google_service_account.nodes.email", "    oauth_scopes    = [\"https://www.googleapis.com/auth/cloud-platform\"]", "  }"]],
    ["scripts/create-vm.sh", ["gcloud compute instances create web-1 --service-account=web@acme.iam.gserviceaccount.com --scopes=cloud-platform"]],
    // The default account with narrow scopes, and comments.
    ["infra/web.tf", instance("scopes = [\"logging-write\", \"monitoring-write\"]")],
    ["infra/web.tf", instance("# scopes = [\"cloud-platform\"]")]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testGcpDefaultServiceAccountSkipsTestsAndCanBeDisabled(): void {
  const lines = instance("scopes = [\"cloud-platform\"]");
  assert.deepEqual(findings([added("examples/simple/main.tf", lines)]), []);
  assert.deepEqual(findings([added("test/fixtures/main.tf", lines)]), []);

  const config = prismConfigSchema.parse({ rules: { gcpDefaultServiceAccount: { enabled: false } } });
  assert.deepEqual(findings([added("infra/web.tf", lines)], config), []);
}
