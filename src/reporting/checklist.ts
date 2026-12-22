import type { Finding } from "../analysis/finding.js";
import { compareSeverity } from "../analysis/severity.js";
import { areaOf, areas } from "../rules/areas.js";

// A question for the reviewer about each rule's findings. A unit test checks that every
// registered rule has one.
export const ruleQuestions: Readonly<Record<string, string>> = {
  "secret-in-diff":
    "Has each credential added here been revoked and replaced? Removing it in a later commit leaves it in the Git history.",
  "credential-file": "Do the committed credential files belong in the repository, or in a secret store?",
  "hardcoded-jwt-secret": "Is each JWT key written in the code replaced by one from a secret store, and the committed key retired?",
  "secret-logging": "Do the new log lines write only that a secret was present, never its value?",
  "url-credentials": "Is each password found in a URL changed, and the URL now built from a secret at run time?",
  "dependency-risk": "Are the new or updated dependencies necessary and trusted?",
  "lockfile-source": "Do the packages from other sources come from places the team trusts?",
  "lookalike-dependency": "Is each flagged dependency the package that was meant, and not a lookalike of a popular one?",
  "stale-lockfile": "Was the lockfile regenerated with the manifest, so the versions installed are the ones reviewed?",
  "risky-dependency-version":
    "Is each older or open-ended dependency version intended, and does a lockfile pin what is actually installed?",
  "unpinned-action": "Can the third-party actions be pinned to a full commit SHA?",
  "workflow-risk": "Can someone who opens a pull request or an issue change what the workflows run, or reach their secrets?",
  "remote-script": "Is each downloaded script checked against a known checksum or signature before it runs?",
  "privileged-container": "Does each container need the privileges it is given?",
  "dockerfile-risk": "Is each image pinned, run as a non-root user, and built without secrets in ENV or ARG?",
  "public-exposure": "Is everything opened to the internet meant to be public?",
  "file-permissions": "Does any file need to be writable by every user, or run with its owner's rights?",
  "kubernetes-rbac": "Does each service account need the roles it is bound to, and nothing cluster-wide?",
  "insecure-infrastructure":
    "Does each role need every action it is granted, and is turning off encryption, TLS 1.2, audit logs, or IMDSv2 intended?",
  "destructive-migration":
    "Is the affected data backed up, and can the migration be rolled back while the previous release is still running?",
  "sql-injection": "Is every value in the flagged queries passed as a parameter?",
  "untrusted-input": "Is each redirect target, outgoing URL, and file path from the request checked against what is allowed?",
  "weak-crypto": "Are secrets hashed with a password hash, encrypted with an authenticated cipher, and made with a cryptographic random generator?",
  "xml-external-entities": "Does every XML parser that turns on DTDs or external entities read only trusted documents?",
  "mass-assignment": "Does each form, serializer, or model write accept only the fields a user may change?",
  redos: "Can a user send the text these regular expressions read, and is its length limited?",
  "insecure-web-config": "Which origins may send credentials, and do the cookies and debug settings match production?",
  "risky-api": "Can input from users, files, or the network reach the flagged calls?",
  "unescaped-html": "Is every value written into the page without escaping either fixed text or sanitized first?",
  "timing-unsafe-comparison": "Are signatures, tokens, and keys compared in constant time?",
  "postmessage-origin": "Does every cross-window message name its target origin, and every handler check `event.origin`?",
  "nosql-injection": "Is every request value cast to text, or matched with `$eq`, before it reaches a MongoDB filter?",
  "template-injection": "Are templates kept in files or fixed text, with request values passed only as variables?",
  "prototype-pollution": "Do merges and assignments by key skip `__proto__`, `constructor`, and `prototype`?",
  "ldap-xpath-injection": "Is every value in an LDAP filter or XPath expression escaped or bound as a variable?",
  "upload-filename": "Are uploads stored under names the server makes, with their type checked?",
  "reflected-xss": "Is every request value escaped before it is written into an HTML response?",
  "log-injection": "Are line breaks removed from request values before they go into log text?",
  "static-iv": "Does every encryption use a new random IV or nonce?",
  "plaintext-password": "Are passwords stored only as slow, salted hashes and checked with the library's verify function?",
  "admin-route-auth": "Does every new admin or internal route check who is calling and what role they have?",
  "zip-slip": "Is every archive entry checked to stay inside the destination before it is written?",
  "regex-injection": "Is every request value escaped before it goes into a regular expression?",
  "electron-security": "Do Electron windows keep Node.js out of web content, with context isolation, the sandbox, and web security on?",
  "unsafe-reflection": "Is every module, class, or method chosen by request input looked up in a fixed table or allowlist?",
  "command-injection": "Do commands run a fixed program, with request values passed as separate arguments and no shell?",
  "weak-password-hashing": "Do password hashes use a bcrypt cost of at least 10, enough PBKDF2 iterations, or Argon2id?",
  "hardcoded-session-secret": "Is the session signing key loaded from a secret store, and was any committed key replaced?",
  "jwt-without-expiry": "Does every token expire, with longer sessions kept by refresh tokens the server can revoke?",
  "weak-tls": "Do TLS settings require TLS 1.2 or later and current cipher suites?",
  "security-headers": "Are CSP, framing protection, HSTS, and nosniff still on, narrowed only where a page needs it?",
  "debug-endpoint": "Are debug and diagnostic endpoints limited to development or to an internal, authenticated port?",
  "mobile-security": "Do release builds keep HTTPS, certificate checks, and WebView file access, mixed content, and debugging off?",
  "insecure-temp-file": "Are temporary files created together with their names, in a private directory rather than a fixed path in /tmp?",
  "public-env-secret": "Are secrets read only by server code, and never in variables the build sends to browsers?",
  "host-header": "Do emailed links use a configured base URL, and does the app accept only its own host names?",
  "unsafe-html-config": "Do sanitizers keep their default allow lists, and is raw HTML from Markdown sanitized?",
  "websocket-origin": "Do WebSocket servers check the Origin header against the app's own origins?",
  "weak-password-policy": "Do new passwords need at least 8 characters, checked against common and breached passwords?",
  "request-size-limit": "Do request body limits fit what each route needs, with large uploads streamed?",
  "token-storage": "Are auth tokens kept in HttpOnly cookies, memory, or the platform's secure storage?",
  "long-session": "Do sessions and access tokens expire within days, with revocable refresh tokens for longer logins?",
  "open-access": "Does the app require authentication by default, and do database rules check who is asking?",
  "brute-force-protection": "Do logins stay rate limited and lock out after a few dozen failed attempts at most?",
  "ssh-host-key": "Do SSH connections check the server's host key against a pinned known_hosts entry?",
  "grpc-plaintext": "Do gRPC connections to other hosts use TLS, or a service mesh that adds it?",
  "service-auth-disabled": "Do databases, brokers, notebooks, and the Docker daemon require authentication outside a developer's machine?",
  "error-details": "Do errors reach clients as generic messages, with stack traces and exception details kept in server logs?",
  "subresource-integrity": "Do scripts and stylesheets from public CDNs pin a version and carry an integrity hash, or come from your own build?",
  "directory-listing": "Do web servers serve only the files pages link to, with directory listing off?",
  "weak-key-size": "Are new RSA, DSA, and Diffie-Hellman keys at least 2048 bits, and elliptic curves at least 224 bits?",
  "spoofable-client-ip": "Is the client's address taken only from proxies the app trusts, not from the first X-Forwarded-For entry?",
  "hardcoded-crypto-key": "Do encryption and MAC keys come from a key management service or secret store, not from the code?",
  "database-tls-disabled": "Do connections to databases on other hosts require TLS and check the server's certificate?",
  "plaintext-credentials": "Do FTP, SMTP, and LDAP logins use TLS, and is Telnet replaced with SSH?",
  "weak-oauth-flow": "Does OAuth sign-in use the code flow with PKCE, the state check, and exact redirect URIs?",
  "static-root-exposure": "Do static file handlers serve only a public folder, never the project root with its source, .env, and .git?",
  "host-path-mount": "Do containers mount only the host folders they need, read-only, and never the host root, system folders, or credentials?",
  "insecure-package-source": "Do package managers keep signature and checksum checks on and download over HTTPS with certificate checks?",
  "unauthenticated-function": "Do serverless functions require authentication, or check every caller themselves when they must stay public?",
  "dev-console-exposed": "Are developer consoles and debug toolbars turned on only in development settings?",
  "ssh-server-config": "Do SSH servers accept only key-based logins?",
  "unconfined-container": "Do containers keep their seccomp, AppArmor, and SELinux profiles?",
  "mesh-mtls-disabled": "Does the service mesh keep mutual TLS strict between services?",
  "ops-tool-auth": "Do operations tools such as Jenkins, Argo CD, and Vault keep their login on?",
  "public-cluster-api": "Is the cluster's Kubernetes API limited to the addresses that manage it?",
  "broker-plaintext-auth": "Do logins to Kafka, RabbitMQ, Redis, MQTT, and NATS go over TLS?",
  "public-resource-policy": "Do resource policies name who gets access instead of allowing every principal?",
  "plain-http-endpoint": "Do load balancers, CDNs, and app platforms redirect HTTP to HTTPS?",
  "unpinned-deploy-image": "Do deployments pin their container images to a version or digest?",
  "saml-validation-disabled": "Do SAML logins keep their signature, audience, and destination checks?",
  "polymorphic-deserialization": "Do deserializers read untrusted data into fixed or allowlisted types?",
  "ci-script-injection": "Do CI scripts read pull request text through quoted environment variables?",
  "iam-privilege-escalation": "Are IAM actions that can grant more access limited to named resources?",
  "session-id-in-url": "Are sessions tracked with cookies only, never in URLs?",
  "llm-code-execution": "Does code the model writes run in a sandbox, or only after a person approves it?",
  "untrusted-model-code": "Do models load from safetensors, or from code pinned to a reviewed revision?",
  "kubernetes-secret-values": "Are the committed Secret values rotated, and the Secrets now filled in from a secret store?",
  "deployment-env-secret": "Are the secrets in the deployment's environment rotated, and read from a secret store instead?",
  "iac-hardcoded-password": "Are the passwords in infrastructure code rotated, and supplied at deploy time instead?",
  "app-config-secret": "Are the passwords in the app's configuration rotated, and read from the environment or a secret store?",
  "ci-config-secret": "Are the secrets in the CI pipeline rotated, and read from the CI's secret store instead?",
  "workflow-credential-exposure": "Do workflows keep their token out of artifacts and pass other repositories only the secrets they need?",
  "android-exported-component": "Are exported Android components protected by a permission or a caller check?",
  "mobile-data-protection": "Does the app keep its files, backups, and Keychain items unreadable to other apps and while the device is locked?",
  "mcp-server-config": "Do MCP servers read their tokens from the environment and run pinned versions over HTTPS?",
  "agent-auto-approve": "Do the committed coding agent settings still ask before running commands?",
  "package-install-script": "Does the package need to run code at install, and is that script small and offline?",
  "ci-oidc-trust": "Does every CI role trust policy name the organization and repository or project allowed to assume it?",
  "configmap-secret": "Have the credentials in this ConfigMap been rotated and moved to a Secret?",
  "public-snapshot": "Is this image or snapshot meant to be public, and has it been checked for keys, credentials, and private data?",
  "kubernetes-control-plane": "Do the API server, etcd, and kubelets require authentication on every port they listen on?",
  "public-load-balancer": "Does this database, cache, or shell need a public load balancer, or can it stay internal?",
  "compose-published-port": "Does this service need a published port, or can it stay on the Compose network or bind to 127.0.0.1?",
  "jwt-signature-bypass": "Is every token verified with the issuer's key before its claims are used?",
  "self-hosted-pr-runner": "Can pull requests from forks reach this self-hosted runner, and is it rebuilt after every job?",
  "workflow-artifact-poisoning": "Are artifacts from pull request runs unpacked outside the workspace and treated as untrusted data?",
  "privileged-pr-checkout": "Can only maintainers start the job that fetches pull request code with the repository's secrets?",
  "ai-service-exposure": "Is this AI tool behind a login or kept on a private network?",
  "unpinned-remote-source": "Is every module, hook, and CI include pinned to a tag or commit?",
  "terraform-sensitive-value": "Are the secrets in these Terraform variables marked sensitive, and were any printed in CI logs rotated?",
  "release-cache-poisoning": "Do the release jobs build from a clean install, without restoring caches?",
  "production-source-map": "Should this production build publish its source maps, or keep them hidden for the error tracker?",
  "browser-secret-key": "Has this API key been rotated, and do API calls now go through a backend?",
  "ingress-snippet-annotations": "Who can create Ingresses for this controller, and do they need raw NGINX snippets?",
  "spoofable-bot-check": "Does the workflow check who opened the pull request, not just who triggered the run?",
  "workflow-all-secrets": "Does each step receive only the secrets it needs, by name?",
  "nginx-config-risk": "Do the nginx locations, aliases, and proxies only serve what they are meant to?",
  "open-proxy": "Which clients may use this proxy, and is everyone else denied?",
  "webview-js-bridge": "Which pages can reach the WebView's JavaScript bridge, and are they all trusted and served over HTTPS?",
  "remote-shell-no-auth": "Who can reach this shell, editor, or desktop, and what login stands in front of it?",
  "long-lived-cloud-key": "Could this workload use a role or federated identity instead of a key that does not expire?",
  "allow-all-network-policy": "Which sources does each workload need, and could the policy name only those?",
  "cognito-guest-access": "Does the app need guest access, and what exactly can the unauthenticated role do?",
  "gcp-default-service-account": "Does this VM have its own service account with only the roles it needs?",
  "long-lived-service-account-token": "Could this client get a short-lived token from the TokenRequest API instead of one that does not expire?",
  "mqtt-anonymous-access": "Does every client log in to this MQTT broker, with its topics limited by an ACL?",
  "remote-debugger-exposed": "Does this debugger stay out of production, and is it bound to localhost when it runs?",
  "open-file-share": "Which hosts and users need this share, and can it be limited to them?",
  "privileged-pod-security": "Which pods in this namespace need privileged access, and can the rest move to a namespace that enforces baseline or restricted?",
  "passwordless-sudo": "Does this image need sudo at run time, or can the root steps happen while it is built?",
  "default-snmp-community": "Can this agent use SNMPv3, or at least a random read-only community limited to the monitoring hosts?",
  "assert-access-check": "Does this access check still run in production builds, or should it raise an error instead of asserting?",
  "insecure-git-source": "Can this Git URL use https:// or ssh:// instead?",
  "long-lived-signed-url": "Could this link be signed for minutes, each time a user asks for it?",
  "mutable-pending-intent": "Can this PendingIntent be immutable, or its Intent name the component it goes to?",
  "supabase-missing-rls": "Does this table have row level security and a policy for each role that may use it?",
  "disabled-security-check": "Is turning off each security check intended, and limited to where it is needed?",
  "hidden-unicode": "Do the lines with hidden characters do what they appear to do?",
  "blanket-suppression": "Can the blanket suppressions name the rules they skip?",
  "missing-tests": "Are tests covering the changed behavior?",
  "skipped-tests": "Will the focused or skipped tests be restored before merging?",
  "incomplete-review": "Who reviews the files that Prism Review could not see?",
  "large-diff": "Could this pull request be split into smaller ones?",
  "oversized-patch": "Has someone read the files too large for Prism Review to inspect?",
  "sensitive-files": "Are security-sensitive changes reviewed by the right owner?",
  "config-change": "Has someone who owns the review configuration approved the change to it?",
  "review-control-change":
    "Did the current owners of the affected paths approve the change to CODEOWNERS or to the files marked generated or vendored?"
};

// For a review without findings, or with only findings from rules that have no question.
export const defaultQuestions = [
  "Are tests covering the changed behavior?",
  "Are security-sensitive changes reviewed by the right owner?",
  "Are deployment, migration, or rollback risks understood?",
  "Are new dependencies necessary and trusted?"
];

const maxQuestions = 8;

// One question per rule, then the repository's own questions. Like the areas in the comment, the
// most severe findings come first, and equally severe ones keep the order of the areas.
export function checklistQuestions(findings: Finding[], extra: readonly string[] = []): string[] {
  const areaIndex = (finding: Finding) => areas.findIndex((area) => area.id === areaOf(finding.ruleId));
  const ordered = [...findings].sort(
    (left, right) => compareSeverity(left.severity, right.severity) || areaIndex(left) - areaIndex(right)
  );
  const asked = new Set<string>();
  for (const finding of ordered) {
    const question = Object.hasOwn(ruleQuestions, finding.ruleId) ? ruleQuestions[finding.ruleId] : undefined;
    if (question !== undefined && asked.size < maxQuestions) {
      asked.add(question);
    }
  }

  return [...(asked.size > 0 ? asked : defaultQuestions), ...extra];
}
