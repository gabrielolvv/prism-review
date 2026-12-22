import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines } from "./line-list.js";

type Language = "python" | "java" | "rust";

const languages: Array<{ language: Language; file: RegExp; assertion: RegExp }> = [
  // Python drops `assert` statements under `-O` and `PYTHONOPTIMIZE`.
  { language: "python", file: /\.py$/i, assertion: /^\s*assert\s+(.+)$/ },
  // The JVM skips `assert` unless it runs with `-ea`.
  { language: "java", file: /\.(?:java|kt)$/i, assertion: /^\s*assert\b\s*\(?(.+)$/ },
  // Rust compiles `debug_assert!` out of release builds.
  { language: "rust", file: /\.rs$/i, assertion: /\bdebug_assert(?:_eq|_ne)?!\s*\((.+)$/ }
];

// Tests and examples, where `assert` is how checks are written, and scripts and notebooks.
const testOrExample =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testing|testdata|fixtures?|examples?|samples?|demos?|spec|conftest|benchmarks?|scripts?|notebooks?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\/|(?:^|\/)test_[^/]*\.py$|_test\.py$|(?:Tests?|IT|Spec)\.(?:java|kt)$/i;

// Checks of who the caller is and what they may do: authentication, roles, permissions, ownership,
// and secrets compared to what the caller sent.
const accessCheck = new RegExp(
  [
    // Framework and model checks, such as Django's `is_authenticated` and Spring's `hasRole`.
    /\b(?:is_authenticated|is_admin|is_superuser|is_staff|is_owner|has_perms?|has_permission|has_role|has_access|check_permission|check_password|verify_password|is_authorized|is_allowed|isAdmin|isAuthenticated|isAuthorized|isOwner|hasRole|hasAuthority|hasPermission|isUserInRole|isSuperuser)\b/.source,
    // Roles, permissions, and scopes compared or looked up.
    /\b(?:role|roles|permissions?|scopes?)\s*(?:(?:==|!=)(?!\s*(?:null|None|nil)\b)|\bin\b)|\bin\s+[\w.]*\b(?:roles|permissions|scopes)\b/.source,
    // Ownership: a record's owner compared to the caller.
    /\b(?:owner_id|owner|user_id|tenant_id|author_id|created_by)\s*==\s*[\w.]*\b(?:request|current_user|g\.user|session|user)\b/.source,
    // Secrets compared to what the caller sent.
    /\b(?:token|api_key|secret|signature|password)\s*==(?!\s*(?:null|None|nil|""|'')(?:\W|$))|\bcompare_digest\s*\(/.source
  ].join("|")
);
const commentLine = /^\s*(?:#|\/\/|\*)/;
// Installed packages committed with the code, such as a virtualenv's `site-packages`.
const installedPackages = /(?:^|\/)(?:site-packages|dist-packages|\.?venv[^/]*|virtualenvs?|env\/(?:Lib|lib)|vendor|third_party|node_modules)\//i;
// A guard the framework enforces before the code runs, which makes the assert a hint for type checkers
// rather than the check itself: login and permission decorators, Django's mixins, and DRF's
// `permission_classes`.
const frameworkGuard =
  /^\s*@(?:\w+\.)*(?:login_required|permission_required|user_passes_test|staff_member_required|superuser_required|\w*_login_required|require_\w+|authenticated\w*|requires_auth\w*|auth_required|admin_required|PreAuthorize|Secured|RolesAllowed)\b|\b(?:LoginRequiredMixin|PermissionRequiredMixin|UserPassesTestMixin|StaffRequiredMixin)\b|\b(?:permission_classes|authentication_classes)\s*(?::[^=\n]{0,120})?=/;
// An explicit note that the assert is known, such as Bandit's `# nosec`.
const acknowledged = /#\s*nosec\b|#\s*type:\s*ignore|NOSONAR/i;

const removal: Record<Language, string> = {
  python: "Python removes `assert` statements when it runs with `-O` or `PYTHONOPTIMIZE`, as some production images do",
  java: "the JVM skips `assert` unless it runs with `-ea`, which production JVMs rarely use",
  rust: "Rust compiles `debug_assert!` out of release builds"
};

export const assertAccessCheckRule: Rule = {
  id: "assert-access-check",
  description:
    "Warns about authentication, permission, and ownership checks written as `assert` in Python and Java, or `debug_assert!` in Rust, which production builds can skip.",
  run({ files, config }) {
    if (!config.rules.assertAccessCheck.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      const language = languages.find(({ file: pattern }) => pattern.test(file.path));
      if (
        language === undefined ||
        file.patch === undefined ||
        testOrExample.test(file.path) ||
        installedPackages.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const lineNumbers: number[] = [];
      lines.forEach(({ line, content, added }, index) => {
        if (!added || commentLine.test(content) || acknowledged.test(content)) {
          return;
        }
        const expression = language.assertion.exec(content)?.[1];
        // Negative assertions, such as `assert not user.is_admin` or `is False`, check a default or a
        // test's state rather than guard a request.
        if (expression === undefined || !accessCheck.test(expression) || /^\s*(?:not\b|!)|\bis\s+False\b|==\s*False\b/.test(expression)) {
          return;
        }
        if (lines.slice(Math.max(0, index - 40), index).some((earlier) => frameworkGuard.test(earlier.content))) {
          return;
        }
        lineNumbers.push(line);
      });
      if (lineNumbers.length === 0) {
        return [];
      }

      const { text, plural } = describeLines(lineNumbers);
      const keyword = language.language === "rust" ? "`debug_assert!`" : "`assert`";
      return [
        {
          ruleId: "assert-access-check",
          title: "Access check written as an assert",
          severity: "warning" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${text} ${plural ? "check" : "checks"} who the caller is or what they may do with ${keyword}. ${removal[language.language].charAt(0).toUpperCase()}${removal[language.language].slice(1)}, and then the check is gone: every caller passes, signed in or not, whatever their role.`,
          recommendation:
            "Write access checks as an `if` that raises or returns an error, such as `PermissionDenied` or `403 Forbidden`, or use the framework's checks, such as Django's `@permission_required`, Flask-Login's `@login_required`, or Spring Security's `@PreAuthorize`. Keep `assert` for invariants in tests and internal code."
        }
      ];
    });
  }
};
