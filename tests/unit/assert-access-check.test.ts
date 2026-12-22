import assert from "node:assert/strict";
import type { ChangedFile } from "../../src/analysis/changed-file.js";
import { defaultConfig, prismConfigSchema } from "../../src/config/schema.js";
import { assertAccessCheckRule } from "../../src/rules/assert-access-check.js";

function added(path: string, lines: string[]): ChangedFile {
  return { path, status: "added", additions: lines.length, deletions: 0, patch: [`@@ -0,0 +1,${lines.length} @@`, ...lines.map((line) => `+${line}`)].join("\n") };
}

function findings(files: ChangedFile[], config = defaultConfig) {
  return assertAccessCheckRule.run({ files, config, configPath: ".prism-review.yml", changedPaths: new Set(files.map((file) => file.path)) });
}

export function testAssertAccessCheckReportsOneFindingPerFile(): void {
  const [finding, ...rest] = findings([
    added("app/views.py", ["def delete_invoice(request, invoice_id):", "    assert request.user.is_authenticated", "    invoice = Invoice.objects.get(pk=invoice_id)", "    assert invoice.owner_id == request.user.id, \"not yours\"", "    invoice.delete()"])
  ]);

  assert.equal(rest.length, 0);
  assert.equal(finding?.severity, "warning");
  assert.equal(finding?.title, "Access check written as an assert");
  assert.deepEqual(finding?.lines, [2, 4]);
  assert.equal(
    finding?.message,
    "Lines 2, 4 check who the caller is or what they may do with `assert`. Python removes `assert` statements when it runs with `-O` or `PYTHONOPTIMIZE`, as some production images do, and then the check is gone: every caller passes, signed in or not, whatever their role."
  );
}

export function testAssertAccessCheckReadsEachLanguage(): void {
  const cases: Array<[string, string[], RegExp]> = [
    ["api/admin.py", ["    assert current_user.is_admin, \"admins only\""], /Python removes/],
    ["api/auth.py", ["    assert hmac.compare_digest(sent, expected)"], /Python removes/],
    ["api/scopes.py", ["    assert \"write\" in token.scopes"], /Python removes/],
    ["src/main/java/com/acme/AdminService.java", ["        assert user.isAdmin() : \"admin only\";"], /JVM skips/],
    ["src/main/kotlin/Orders.kt", ["    assert(order.ownerId == user.id || user.hasRole(\"admin\"))"], /JVM skips/],
    ["src/handlers.rs", ["    debug_assert!(session.user.is_admin(), \"admin only\");"], /compiles `debug_assert!` out/]
  ];
  for (const [path, lines, message] of cases) {
    const result = findings([added(path, lines)]);
    assert.equal(result.length, 1, `${path}: ${lines.join(" | ")}`);
    assert.match(result[0]?.message ?? "", message, path);
  }
}

export function testAssertAccessCheckSkipsOtherAssertions(): void {
  const cases: Array<[string, string[]]> = [
    // Invariants and input checks that are not about access.
    ["app/models.py", ["    assert isinstance(amount, Decimal)", "    assert len(tokens) > 0", "    assert user_id is not None"]],
    ["app/tokenizer.py", ["    assert token.text != \"\""]],
    ["src/main/java/User.java", ["        assert role != null : \"role is required\";", "        assertTrue(user.isAdmin());"]],
    ["app/models.py", ["    assert user.is_admin is False  # Default value", "    assert not user.is_superuser"]],
    // Access checks written as an `if`, and Rust's `assert!`, which release builds keep.
    ["app/views.py", ["    if not request.user.is_authenticated:", "        raise PermissionDenied"]],
    ["src/handlers.rs", ["    assert!(session.user.is_admin());"]],
    ["app/views.py", ["    # assert request.user.is_superuser"]],
    // Asserts after a guard the framework enforces, which only tell type checkers what is known.
    ["zerver/views/home.py", ["@zulip_login_required", "def home(request):", "    assert request.user.is_authenticated"]],
    ["api/views.py", ["class TokenView(APIView):", "    permission_classes = [IsAuthenticated]", "", "    def get(self, request):", "        assert request.user.is_authenticated"]],
    ["accounts/adapter.py", ["        assert request.user.is_authenticated  # nosec"]],
    // Packages installed into a committed virtualenv.
    ["env/Lib/site-packages/allauth/account/adapter.py", ["        assert request.user.is_authenticated"]]
  ];
  for (const [path, lines] of cases) {
    assert.deepEqual(findings([added(path, lines)]), [], `${path}: ${lines.join(" | ")}`);
  }
}

export function testAssertAccessCheckSkipsTestsAndCanBeDisabled(): void {
  const lines = ["    assert request.user.is_authenticated"];
  for (const path of ["tests/test_views.py", "app/test_views.py", "app/views_test.py", "conftest.py", "src/test/java/AuthTest.java", "examples/app.py", "scripts/seed.py"]) {
    assert.deepEqual(findings([added(path, lines)]), [], path);
  }

  const config = prismConfigSchema.parse({ rules: { assertAccessCheck: { enabled: false } } });
  assert.deepEqual(findings([added("app/views.py", lines)], config), []);
}
