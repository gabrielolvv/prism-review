# Changelog

All notable changes to Prism Review are documented in this file.

## 0.188.0 - 2026-12-22

### Added

- `webview-file-access` rule: flags WebViews that let pages loaded from `file://` URLs read any website as the signed-in user or the app's other local files, so a downloaded or cached HTML file runs with that access: `setAllowUniversalAccessFromFileURLs(true)` and `setAllowFileAccessFromFileURLs(true)` in Java and Kotlin, the same keys on WKWebView preferences in Swift and Objective-C, the props in React Native and Flutter, and the properties in Xamarin and .NET MAUI. It is high for universal access and a warning for file access alone. Settings passed through from a prop, WebView libraries, copies of Cordova, editor history, benchmarks, vulnerable-by-design apps, examples, and tests are skipped. On 5,674 files from GitHub's code search it reports 3,078 in 2,455 repositories.

## 0.187.0 - 2026-12-22

### Added

- `gcp-workload-identity-trust` rule: flags Google Cloud Workload Identity pool providers that trust GitHub Actions, GitLab.com, HCP Terraform, CircleCI, or Buildkite tokens without an attribute condition that names your repositories, owner, projects, or organization, since those services sign tokens for all of their users, in Terraform, `gcloud` scripts, Config Connector, and Pulumi, and warns about `principalSet://.../workloadIdentityPools/<pool>/*` bindings on such pools. Conditions over several lines or set from a variable, pools for other clouds, self-hosted issuers, vendored packages, examples, and tests are skipped. On 2,444 files from GitHub's code search it reports 79 in 77 repositories.

## 0.186.0 - 2026-12-22

### Added

- `eks-wildcard-trust` rule: flags AWS roles trusted through an EKS cluster's OIDC provider, IAM roles for service accounts, that any pod can assume, since Kubernetes gives every pod a token for its service account: trust policies that check only the `:aud` condition, a `:sub` of `system:serviceaccount:*` or `*:*`, and `namespace_service_accounts = ["*:*"]` in the Terraform module, and warns when a wildcard covers one namespace. It reads JSON, Terraform, CloudFormation, and the CDK. Named service accounts, CI providers, which `ci-oidc-trust` reads, examples, and tests are skipped. On 3,927 files from GitHub's code search it reports 121 in 88 repositories, 84 of them high.

## 0.185.0 - 2026-12-22

### Added

- `open-package-registry` rule: flags self-hosted registries that let anyone publish, so whoever reaches them can replace the images, packages, and charts builds and clusters pull: Docker's `registry:2` without `REGISTRY_AUTH`, Verdaccio with `publish: $all` or `$anonymous` under deployment paths, pypiserver with `-a .`, and ChartMuseum with its upload API on and no login. Registries with a login, pull-through caches, local Compose stacks, Verdaccio configs for testing publishes, chart defaults, development setups, examples, and tests are skipped. On 4,407 files from GitHub's code search it reports 332 in 281 repositories.

### Changed

- `default-credentials` and `database-api-no-auth` also skip `localhost`, Tilt, and Skaffold paths as development setups.

## 0.184.0 - 2026-12-22

### Added

- `database-api-no-auth` rule: flags database APIs and admin consoles deployed without a login, which put the data one HTTP request away from anyone who reaches them: Hasura with no `HASURA_GRAPHQL_ADMIN_SECRET`, PostgREST serving anonymous requests as `postgres` or another superuser, mongo-express with `ME_CONFIG_BASICAUTH` off, pgweb connected to a database without `--auth-user`, and phpMyAdmin with `AllowNoPassword` or `PMA_ARBITRARY`, as a warning. Hasura metadata and Dockerfiles, local Compose stacks, bundled copies, development setups, examples, and tests are skipped. On 6,558 files from GitHub's code search it reports 422 in 399 repositories, 82 of them high.

### Changed

- `default-credentials` shares its deployment path checks with `database-api-no-auth`, with no change to what it reports.

## 0.183.0 - 2026-12-22

### Added

- `default-credentials` rule: flags services deployed with the default password their image, chart, or documentation ships with, which scanners try first: Grafana's `admin`, MinIO's `minioadmin`, RabbitMQ's `guest`, Keycloak's and pgAdmin's `admin`, Airflow's, Elasticsearch's, and Neo4j's defaults, and `postgres`, `root`, or `example` for Postgres, MySQL, MariaDB, and MongoDB. It reads Compose files, Kubernetes `env` entries, Helm values, `.env` files, and ECS and Terraform pairs, and reports high for admin consoles. Compose and bare `.env` files count only under deployment paths, since they are most often a local stack; variables, secret references, development setups, templates, CI, examples, and tests are skipped. On 7,734 files from GitHub's code search it reports 334 in 328 repositories.

## 0.182.0 - 2026-12-22

### Added

- `supabase-missing-rls` rule: flags Supabase tables created in the `public` schema without row level security anywhere in the change, which the auto-generated API exposes to anyone with the project's anon key, shipped in every client, to read and write every row. It also warns about views in `public` without `security_invoker = true`, which return rows the tables' policies would hide. It reads SQL under `supabase/`, and SQL elsewhere that uses Supabase's auth helpers and roles. Row level security enabled in the same change, also in loops, other schemas, tables revoked from `anon`, plain Postgres projects, seeds, and tests are skipped. On 4,509 SQL files from GitHub's code search it reports 1,111 in 935 repositories, 428 of them high.

## 0.181.0 - 2026-12-22

### Added

- `mutable-pending-intent` rule: flags Android PendingIntents created with `FLAG_MUTABLE` around an implicit Intent, one with no component or package, such as `new Intent()` or `Intent(Intent.ACTION_VIEW)`. Any app that receives such a PendingIntent can fill in the target and data, and Android then sends it with your app's identity and permissions, reaching unexported components and content providers. It reads `getActivity`, `getService`, `getBroadcast`, and their variants in Java and Kotlin, follows an Intent variable defined above the call, and skips Intents made explicit with `setClass`, `setComponent`, or `setPackage`, `FLAG_IMMUTABLE`, tests, samples, labs, and scanner fixtures. On 4,687 files from GitHub's code search that use `FLAG_MUTABLE`, it reports 58 in 52 repositories.

## 0.180.0 - 2026-12-22

### Added

- `long-lived-signed-url` rule: warns about signed URLs that stay valid for more than a day, which anyone who gets the link, from a log, a forwarded email, or a chat, can use without logging in until they expire. It reads S3 presigned URLs from boto3, the JavaScript, Go, Java, and Ruby SDKs, and `aws s3 presign --expires-in`, Google Cloud Storage signed URLs, and Azure shared access signatures, with durations such as `ExpiresIn=604800`, `timedelta(days=7)`, `7*24*time.Hour`, `Duration.ofDays(7)`, and `AddYears(2)` near the signing call, and reports high when a link lasts more than a week. Links of a day or less, durations away from a signing call, committed virtualenvs, examples, and tests are skipped. On 6,063 files from GitHub's code search it reports 1,147 in 962 repositories.

## 0.179.0 - 2026-12-22

### Added

- `insecure-git-source` rule: flags code fetched over Git without encryption, with `http://` or `git://` URLs that neither encrypt the connection nor prove who the server is, so anyone on the network path can hand back different code. It reads `git clone`, `fetch`, `pull`, `submodule add`, and `remote add` in scripts, Dockerfiles, Makefiles, and CI pipelines, submodules in `.gitmodules`, and Git dependencies in `package.json`, Gemfiles, `Cargo.toml`, and Terraform module sources, and reports a warning for submodules, which Git checks by their pinned commit. `https://` and SSH URLs, `insteadOf` rewrites, package metadata, local, private, and templated hosts, examples, and tests are skipped. On 4,350 files from GitHub's code search it reports 2,940 in 2,134 repositories.

## 0.178.0 - 2026-12-22

### Added

- `assert-access-check` rule: warns about authentication, permission, role, and ownership checks written as `assert` in Python, Java, and Kotlin, or `debug_assert!` in Rust, such as `assert request.user.is_authenticated` or `assert invoice.owner_id == request.user.id`. Python drops `assert` under `-O` and `PYTHONOPTIMIZE`, the JVM skips it without `-ea`, and Rust compiles `debug_assert!` out of release builds, so every caller then passes. Asserts after a decorator, mixin, or DRF `permission_classes` that already enforce the check, negative assertions, null checks, `# nosec`, committed virtualenvs, tests, scripts, and examples are skipped. On 7,090 files from GitHub's code search it reports 343 in 289 repositories.

## 0.177.0 - 2026-12-22

### Added

- `default-snmp-community` rule: flags SNMP agents and network devices set up with a default community string such as `public` or `private`, which scanners try first and SNMP v1 and v2c send in clear text as their only password. It reads net-snmp's `rocommunity`, `rwcommunity`, and `com2sec` open to any source, and `snmp-server community` on Cisco IOS and similar devices, in configs, templates, playbooks, scripts, and Dockerfiles, and reports high when the community allows writes. Communities limited to a host, subnet, or access list, random communities, SNMPv3, clients that poll with a community, lookups, exploit collections, examples, tests, and labs are skipped. On 3,342 files from GitHub's code search it reports 601 in 308 repositories, 277 of them high.

## 0.176.0 - 2026-12-22

### Added

- `passwordless-sudo` rule: warns about container images that give a user or group passwordless `sudo` for every command, `NOPASSWD: ALL`, which undoes running as a non-root `USER`: any code running as that user becomes root in the container with one command. It reads Dockerfiles and Containerfiles, `sed` edits of `/etc/sudoers`, sudoers files copied into images, and entrypoint and image scripts, and names the user, the group, or every user. Single-command grants, grants to root, CI build users, and development users, development containers, examples, and tests are skipped. On 1,665 files from GitHub's code search it reports 977 in 879 repositories.

## 0.175.0 - 2026-12-22

### Added

- `privileged-pod-security` rule: warns about Kubernetes namespaces labeled `pod-security.kubernetes.io/enforce: privileged`, which turns Pod Security Admission off so any pod there can run privileged, share the node's network and processes, and mount its folders. It reads Namespace manifests, Kustomize labels, Argo CD's `managedNamespaceMetadata`, Terraform, client code, `kubectl` and `oc label` commands, and `privileged` defaults in a `PodSecurityConfiguration`, and names the namespace when it can. Namespaces for node agents, such as CNI, load balancers, storage, monitoring, and `*-system` namespaces, labels with a comment that gives the reason, `warn` and `audit` labels, policies that match the label, examples, and tests are skipped. On 3,203 files from GitHub's code search it reports 582 in 458 repositories.

## 0.174.0 - 2026-11-30

### Added

- `open-file-share` rule: flags file shares that anyone who reaches them can use without a login: NFS exports to `*`, `0.0.0.0/0`, or `::/0` in `/etc/exports` and the scripts, playbooks, and Dockerfiles that write it, Samba shares with `guest ok = yes` or `public = yes`, and vsftpd's `anonymous_enable=YES`. It reports high when the share allows writes, with `rw` or `no_root_squash`, `read only = no`, or anonymous uploads, since anyone can then replace and plant files that other machines run. Exports to named hosts and subnets, Samba shares with logins, the printers share, examples, tests, and capture-the-flag labs are skipped. On 4,756 files from GitHub's code search it reports 1,100 in 935 repositories, 846 of them high.

## 0.173.0 - 2026-11-30

### Added

- `remote-debugger-exposed` rule: flags debuggers that listen on every network interface, or connect to whoever asks, outside development setups. Debugger protocols have no login, so whoever attaches can run code in the process and read its secrets. It reads JDWP with `server=y` and `address=*:port` or `0.0.0.0`, debugpy and ptvsd on `0.0.0.0`, Delve headless with `--listen=:2345`, Ruby's `rdbg` and `rdebug-ide` on `0.0.0.0`, and Xdebug's `discover_client_host` and `remote_connect_back`. Localhost bindings, debug and development setups, Maven and Gradle runs, debugpy behind a debug flag, examples, and tests are skipped. On 6,842 files from GitHub's code search it reports 1,449 in 1,194 repositories.

## 0.172.0 - 2026-11-30

### Added

- `mqtt-anonymous-access` rule: flags MQTT brokers that let clients connect without a login, so anyone who can reach the port can read and publish to the topics the ACL leaves open and send commands to the devices that trust the broker. It reads Mosquitto's `allow_anonymous true` in configs, ConfigMaps, scripts, and Terraform, EMQX's `allow_anonymous = true` and `EMQX_ALLOW_ANONYMOUS`, VerneMQ's `allow_anonymous = on` and `DOCKER_VERNEMQ_ALLOW_ANONYMOUS`, and RabbitMQ's `mqtt.allow_anonymous = true`, and reports high when the file also listens on every interface or publishes an MQTT port. Brokers on `127.0.0.1`, EMQX's internal zone, other protocols, messages and checks, examples, and tests are skipped. On 4,725 files from GitHub's code search it reports 1,790 in 1,480 repositories, 1,388 of them high.

## 0.171.0 - 2026-11-30

### Added

- `long-lived-service-account-token` rule: warns about Kubernetes service account tokens that do not expire, which anyone who can read Secrets in the namespace or finds a copy in a CI setting or kubeconfig can use until someone deletes the Secret. It reads Secrets of type `kubernetes.io/service-account-token` in manifests, Helm and OpenShift templates, Terraform, scripts, and client code, and `kubectl create token` with a `--duration` longer than a week, and reports high when the same file binds a service account to `cluster-admin`. Lookups and listings of existing token Secrets, policies and scanners that match the type, examples, and tests are skipped. On 5,145 files from GitHub's code search it reports 1,898 in 1,474 repositories, 347 of them high.

## 0.170.0 - 2026-11-30

### Added

- `gcp-default-service-account` rule: warns about Google Cloud VMs and GKE nodes that run as Compute Engine's default service account, which projects grant Editor, with the `cloud-platform` scope, so anyone who takes over the machine or reaches its metadata server gets a token for most of the project. It reads Terraform instances, instance templates, and GKE node configurations, and `gcloud` create commands. Dedicated service accounts, narrower scopes, comments, and examples are not reported. On 805 Terraform files from GitHub's code search, it reports 182 in 146 repositories.

## 0.169.0 - 2026-11-30

### Added

- `cognito-guest-access` rule: warns about Amazon Cognito identity pools with guest access, which give anyone with the pool's ID, shipped in every client, AWS credentials for the unauthenticated role without signing in. It reads Terraform, CloudFormation and Serverless templates, the CDK, and Amplify's settings, and reports high when a policy in the same file allows every action of a service. Guest access turned off, comments, tests, and examples are not reported. On 1,683 files from GitHub's code search, it reports 541 in 454 repositories, 38 of them high.

## 0.168.0 - 2026-11-30

### Added

- `allow-all-network-policy` rule: warns about Kubernetes network and service mesh policies that allow all traffic and so undo a default deny and the narrower policies beside them: NetworkPolicies with `podSelector: {}` and an empty ingress rule, Istio ALLOW AuthorizationPolicies with an empty rule, and Cilium policies that open every endpoint to `world` or `all`. Policies that name sources, single-workload policies, Istio DENY policies, and example, test, and local clusters are not reported. On 1,438 manifests from GitHub's code search, it reports 61 in 56 repositories.

## 0.167.0 - 2026-11-30

### Added

- `long-lived-cloud-key` rule: warns about infrastructure code that creates cloud credentials valid for months or years, whose secret stays in the deployment's state and is usually copied into CI settings: AWS access keys, Google Cloud service account keys, and Azure application and service principal secrets, in Terraform, CloudFormation, the CDK, and Pulumi. References to existing keys, federation resources, tests, and examples are not reported. On 4,246 files from GitHub's code search, it reports 2,723 in 2,233 repositories.

## 0.166.0 - 2026-11-30

### Added

- `remote-shell-no-auth` rule: reports, as high, tools started over the network without a login that give a shell, a desktop, or the cluster: `kubectl proxy --address=0.0.0.0`, code-server with `--auth none`, ttyd and writable GoTTY without `-c` credentials, and x11vnc or TigerVNC without a password. Loopback bindings, logins, read-only GoTTY, printed and logged commands, command catalogs such as GTFOBins, and test and local setups are not reported. On 2,848 files from GitHub's code search, it reports 291 in 265 repositories.

## 0.165.0 - 2026-11-30

### Added

- `webview-js-bridge` rule: reports Android WebViews that expose Java objects with `addJavascriptInterface` and load pages the app does not control, so every script on those pages can call the exposed methods with the app's permissions and data. Pages over plain HTTP are high; URLs from intents and deep links, directly or through a variable, without a host check are warnings. HTTPS and bundled pages, checked hosts, WebViews without a bridge, tests, and samples are not reported. On 1,573 Java and Kotlin files from GitHub's code search, it reports 151 in 131 repositories.

## 0.164.0 - 2026-11-30

### Added

- `open-proxy` rule: reports, as high, forward proxies that any client can use to reach the internet under the server's address and the internal services and cloud metadata only the server can reach: Apache's `ProxyRequests On` without access limits, Squid's `http_access allow all` unless it listens on loopback or an earlier `deny all` closes it, and nginx forwarding to the host each request names. Restricted and reverse proxies, Squid lines with further ACLs, code that writes configurations, vendored libraries, and test, CI, and local setups are not reported. On 3,028 configurations from GitHub's code search, it reports 520 in 475 repositories.

## 0.163.0 - 2026-11-30

### Added

- `nginx-config-risk` rule: reports nginx settings that let requests reach more than the configuration means to serve: an `alias` ending in a slash under a prefix `location` that does not, which opens the folder above to path traversal, and `proxy_pass` to a host from the request, which allows server-side request forgery (high), and `$uri` or `$document_uri` in redirects and headers, which nginx decodes and so allows header injection (warning). Matching slashes, regular expression and `internal` locations, fixed upstreams, `$request_uri`, tests, and documentation are not reported. On 1,769 nginx configurations from GitHub's code search, it reports 40 in 40 repositories.

## 0.162.0 - 2026-11-30

### Added

- `workflow-all-secrets` rule: warns about GitHub Actions workflows and composite actions that expose every secret at once, with `${{ toJSON(secrets) }}` or `secrets[...]` with a computed name, which makes GitHub send every secret to the runner, so any action or script in the job can read them all. Findings are high when the step also writes the secrets to a file or the log. Named secrets, `secrets` variables in scripts, other contexts as JSON, and example workflows are not reported. On 691 workflows from GitHub's code search, it reports 637 in 534 repositories, 37 of them high.

## 0.161.0 - 2026-11-30

### Added

- `spoofable-bot-check` rule: reports `pull_request_target` and `workflow_run` workflows that trust a bot by `github.actor` or `github.triggering_actor`, such as `github.actor == 'dependabot[bot]'`. The actor is whoever caused the latest event, so someone can open a pull request from a fork, get a bot to push to it, and pass the check in a workflow that has the repository's secrets and a write token. Findings are high when the workflow approves, merges, or checks out the pull request. Checks of the pull request's author or origin, workflows that use `dependabot/fetch-metadata` with its verification on, checks that only skip a bot, other triggers, and example workflows are not reported. On 3,207 workflows from GitHub's code search, it reports 464 in 451 repositories, 309 of them high.

## 0.160.0 - 2026-11-30

### Added

- `ingress-snippet-annotations` rule: warns about ingress controllers that let anyone who can create an Ingress add raw NGINX configuration and, through the controller's service account, read the cluster's Secrets, as in CVE-2021-25742. It reads ingress-nginx's `allow-snippet-annotations` in ConfigMaps, Helm values, `--set`, Terraform, and `kubectl patch`, `annotations-risk-level: Critical`, and F5 NGINX's `enableSnippets` and `-enable-snippets`. Settings turned off, chart templates that set the value only when asked, scripts that check it, and test and local clusters are not reported. On 3,556 files from GitHub's code search, it reports 1,215 in 902 repositories, 351 of them copies of ingress-nginx's own manifests from before 1.9.

## 0.159.0 - 2026-11-30

### Added

- `browser-secret-key` rule: reports API clients allowed in the browser with `dangerouslyAllowBrowser: true`, the switch of the OpenAI, Anthropic, Groq, and other Stainless SDKs, and given a key that the build puts in the page. A public build variable, such as `VITE_` or `NEXT_PUBLIC_`, or a key written in the code is high; another environment variable, which reaches the browser only if the bundler inlines it, is a warning. Keys users supply, placeholders, server code, the SDKs' own definitions, tests, and examples are not reported. On 4,072 files from GitHub's code search, 3,860 of them turning the switch on, it reports 1,747 in 1,532 repositories.

## 0.158.0 - 2026-11-18

### Added

- `production-source-map` rule: warns about production web builds that publish source maps, which let anyone rebuild the application's original source with its comments, internal routes, and feature flags. It reads Next.js `productionBrowserSourceMaps`, Vue CLI `productionSourceMap`, Vite and Nuxt `sourcemap`, webpack, Rspack, and Rsbuild `devtool`, including the production branch of a condition, Angular's production `sourceMap`, and `GENERATE_SOURCEMAP=true`. Hidden maps, maps deleted after upload to an error tracker, development servers and settings, library and server builds, tests, and examples are not reported. On about 760 build configuration files from 73 open-source web applications and the earlier corpora, it reports 26 in 20 projects.

## 0.157.0 - 2026-11-18

### Added

- `release-cache-poisoning` rule: warns about GitHub Actions jobs that publish a release and restore a cache, which any workflow on the default branch can poison, as in the December 2024 Ultralytics compromise. It reads publishing commands and actions, from `npm publish` and `twine upload` to GoReleaser and `pypa/gh-action-pypi-publish`, every job of workflows started only by a release or tag, and caches from `actions/cache`, `actions/setup-go`'s default, Gradle's setup, `Swatinem/rust-cache`, setup actions with `cache:`, `setup-ruby`, `setup-uv`, and Docker's `type=gha`. Caching turned off, checks that also run on tags, snapshot builds, pushes to a local registry, and example workflows are not reported. On 2,756 workflows, 158 with a publishing job, it reports 59 in 47 repositories.

## 0.156.0 - 2026-11-18

### Added

- `terraform-sensitive-value` rule: warns about Terraform secrets left visible in `plan` and `apply` output, which usually end up in CI logs and pull request comments. It reads `variable` blocks whose name ends in a secret, such as `db_password`, `github_token`, or `slack_webhook_url`, without `sensitive = true` or `ephemeral = true`, and `nonsensitive()` around a value named for a secret. Settings about secrets, such as `password_length` or `secret_name`, `bool` and `number` variables, descriptions of a secret's name or ARN, comparisons, map keys, and hashes, `.tfvars` files, and tests and examples are not reported. On about 4,650 Terraform files, where 41 of 150 variables named for secrets are marked, it reports 61 files in 14 repositories, including two secrets passed to a Helm chart through `nonsensitive()`.

## 0.155.0 - 2026-11-18

### Added

- `unpinned-remote-source` rule: warns about code pulled from a reference that moves, so whoever can push to it changes what runs here without a review. It reads Terraform and Terragrunt modules whose git source has no `ref` or names a branch, registry and `tfr://` modules without a version, pre-commit hooks with `rev:` set to a branch, and GitLab CI `remote:` includes without a commit SHA, `project:` includes without a `ref` or on a branch, and components without a version or at `~latest`. Tags, commit SHAs, local paths, templated sources, tflint plugins, and development, example, and test stacks are not reported. On 21,917 Terraform, Terragrunt, pre-commit, and GitLab CI files, it reports 39: 34 workspace definitions from one organization that use its own module without a `ref`, 3 Stratus Red Team techniques that use a registry module without a `version`, Apache Camel K's pre-commit hook at `master`, and GitLab's own pipeline, which includes a file from another project's `main` branch.

### Fixed

- `compose-published-port` no longer reports Compose files for sandboxes, such as Tinkerbell's sandbox in Lokomotive. A new run of the earlier validations, on candidate lists rebuilt one file at a time after the parallel build had dropped some paths, found the same reports for `public-snapshot`, `kubernetes-control-plane`, `public-load-balancer`, and `ai-service-exposure`, and one more for `compose-published-port`: AIBrix's standalone deployment, which publishes Redis on every interface. Its documentation now gives about 1,030 Compose files, 81 of them for production, and 3 reports.

## 0.154.0 - 2026-11-18

### Added

- `ai-service-exposure` rule: reports AI tools opened to others without a login. It reads Open WebUI's `WEBUI_AUTH` turned off and Ray's dashboard on every interface of a host from systemd units and shell scripts (high), and `ray.init(dashboard_host="0.0.0.0")` in Python, Gradio share links without `auth`, `--share` in text-generation-webui and Stable Diffusion web UI, `OLLAMA_ORIGINS=*`, and `OLLAMA_HOST=0.0.0.0` on a host (warning). Bindings inside Dockerfiles, Compose files, and Kubernetes manifests, where published ports and Services decide exposure, logins, tests, and examples are not reported. On about 12,900 files from AI model servers, web UIs, and ML libraries, it reports 3, each turning Open WebUI's login off.

## 0.153.0 - 2026-11-18

### Added

- `privileged-pr-checkout` rule: reports `pull_request_target`, `issue_comment`, and `workflow_run` workflows that fetch a pull request's code with commands, such as `gh pr checkout`, `git fetch` of `pull/N/head`, `git checkout` of the head SHA, or a clone of the fork, where it runs with the repository's secrets and a write token. `workflow-risk` already reads `actions/checkout` with a pull request `ref`. Findings are high when later steps run workspace code and warnings otherwise. Jobs that only maintainers can start, by association, team membership, permission lookup, or approval label, `pull_request` workflows, and example workflows are not reported. On 3,104 workflows, 294 of them with these triggers, it warns about one: a `pull_request_target` workflow that checks out pull requests with `gh` and scans them.

## 0.152.0 - 2026-11-18

### Added

- `workflow-artifact-poisoning` rule: reports GitHub Actions workflows triggered by `workflow_run` that unpack the triggering run's artifacts into the workspace, where files from a fork pull request's run can replace the scripts, actions, and build files that later steps run with the workflow's secrets and write token. It reads `actions/download-artifact` with the triggering run's `run-id`, `dawidd6/action-download-artifact`, `gh run download`, and the REST API with `unzip`, and reports high when a later step runs workspace code and a warning otherwise. Artifacts unpacked into a separate directory, workflows without checked-out code, runs limited to pushes, and example workflows are not reported. On 3,104 workflows, 17 of them downloading a triggering run's artifacts, it reports one: a pull request linter that unpacks a pull request run's artifact into the workspace and then runs a script from the checkout.

## 0.151.0 - 2026-11-18

### Added

- `self-hosted-pr-runner` rule: warns about GitHub Actions workflows that run `pull_request` jobs on self-hosted runners, where code from fork pull requests runs on your machines and can stay there, read later jobs' secrets and caches, and reach the runner's network, as in the 2024 attacks on PyTorch's runners. It reads every `pull_request` trigger form and `runs-on` with the `self-hosted` label, inline, as a list, or through the matrix. Jobs whose `if:` keeps fork pull requests out or waits for a maintainer, runners and jobs kept to a named repository, such as a private enterprise copy, GitHub-hosted runners, and example workflows are not reported. On 3,104 workflows, 47 of them naming self-hosted runners, it warns about 4: three Checkov workflows and Microsoft's hcsshim.

## 0.150.0 - 2026-11-18

### Added

- `jwt-signature-bypass` rule: reports, as high, JSON Web Token code that turns signature verification off, so anyone can write a token with the claims they want and have it accepted. It reads .NET's `RequireSignedTokens = false` and pass-through `SignatureValidator`s, Ruby's `JWT.decode(token, key, false)`, jose4j's skip and no-constraint switches, Java JWT's `Algorithm.none()`, JJWT's `unsecured()` and unsecured parsing, Nimbus's `PlainJWT`, jwx's `WithVerify(false)` and `ParseInsecure`, golang-jwt's `UnsafeAllowNoneSignatureType`, jose's `UnsecuredJWT`, lcobucci/jwt's unsecured signer, and Rust's `insecure_disable_signature_validation()`. Tokens verified with a key right after they are read, uses with a comment that explains why the token is trusted, claim-only checks, library definitions, and tests are not reported. On 43 files that name these switches or claim checks, it reports 2, both accepting unsigned tokens on purpose: golang-jwt's command-line tool and Ory Fosite's OpenID Connect request objects.

## 0.149.0 - 2026-11-18

### Added

- `compose-published-port` rule: warns about production Docker Compose and Swarm stack files that publish a database, cache, broker, search engine, or shell port on every network interface of the host. Docker opens published ports ahead of host firewalls such as ufw and firewalld, so the service is reachable from the internet unless something in front of the host blocks it. It reads short and long port syntax, including remapped host ports, variables, ranges, and IPv6, in files whose path names a production, stack, deploy, release, live, or Swarm setup. Loopback and private bindings, web ports, `expose`, development and override Compose files, and Kubernetes manifests are not reported. On about 945 Compose files, 90 of them for production, it reports 2: Apache DolphinScheduler's deployment file, which publishes PostgreSQL, and Sock Shop's logging stack, which publishes Kibana.

## 0.148.0 - 2026-11-18

### Added

- `public-load-balancer` rule: reports, as high, Kubernetes Services of type `LoadBalancer` that put a database, cache, broker, search engine, or remote shell on a public cloud load balancer, where anyone on the internet can try passwords or read data left without authentication. It reads Service manifests in YAML and JSON, Helm values with a `LoadBalancer` service and named ports, and Terraform's `kubernetes_service` resources, for the ports `public-exposure` reports and Kafka, ZooKeeper, AMQP, RabbitMQ's console, InfluxDB, ClickHouse, and Consul. Internal load balancer annotations for AWS, Google Cloud, Azure, OpenStack, IBM Cloud, Oracle Cloud, and Alibaba Cloud, `loadBalancerSourceRanges` without `0.0.0.0/0`, web ports, templated types, values turned off with `enabled: false`, and test and local clusters are not reported. On 721 files with a `LoadBalancer` Service, it reports 3: two archived Elasticsearch examples in Kubernetes' examples and Bitnami's Gitea chart, which puts SSH on a public load balancer by default.

## 0.147.0 - 2026-11-18

### Added

- `kubernetes-control-plane` rule: reports Kubernetes control plane settings that let requests in without authentication, which give whoever reaches the port the cluster's Secrets and pod specs. It reads the API server's insecure port and binding (high), static token and password files, and `AlwaysAdmit` (warning), etcd without client certificates or over HTTP beyond localhost (high) or with `auto-tls` (warning), and the kubelet's `AlwaysAllow` (high), read-only port, and anonymous access (warning), as flags, kubeadm, k3s, RKE, and kops settings, kubelet and etcd configuration files, and `ETCD_` environment variables. Safe values, templates, schemas, benchmark checks such as kube-bench's, mock data, and tests are not reported. On about 770 settings files and scripts from Kubernetes distributions, installers, and security tools, it reports 8, including Kubernetes' GCE `kube-up` scripts, Cilium's etcd unit, and MicroK8s' upgrade script, and etcd 3.3's functional test settings, which sit at the repository's root.

## 0.146.0 - 2026-11-18

### Added

- `public-snapshot` rule: reports machine images and snapshots shared with every AWS account, which anyone can then launch, mount, or restore to read the files, keys, and data in them. RDS and Aurora snapshots and EBS snapshots are high; public AMIs and Azure Compute Galleries shared with the community are warnings, since operating system and product publishers share images on purpose, and so is a snapshot shared next to a public image. It reads Terraform's `shared_accounts` and `aws_ami_launch_permission`, Packer's `ami_groups` and `snapshot_groups`, EC2 Image Builder's `user_groups`, the AWS CLI and PowerShell commands that share with `all`, and SDK calls in Python, Go, and JavaScript. Sharing with named accounts, removals, and other uses of `all` are not reported. On about 6,700 files from Packer, AMI, and cloud security projects and the earlier corpora's matching files, it reports four warnings, all for images meant to be public: Buildkite's Elastic CI Stack AMIs, and Flatcar's and CoreOS's operating system AMIs.

## 0.145.0 - 2026-11-18

### Added

- `configmap-secret` rule: reports, as high, passwords, tokens, and keys written into Kubernetes ConfigMaps, which are committed to the repository and, in the cluster, readable by the built-in `view` role and usually left out of encryption at rest. It reads keys named like secrets in `data`, settings in config files kept in a ConfigMap, such as `spring.datasource.password=...` in `application.properties`, and Kustomize `configMapGenerator` literals, before redaction and without printing the values. Templated values, placeholders, base64-encoded sample values, names of Secrets and their keys, non-secret settings, examples, and tests are not reported. On about 3,090 ConfigMap manifests and Kustomize files, it reports one: the gateway admin password in the Apache Linkis 1.8.0 Helm chart.

### Changed

- `kubernetes-secret-values` now shares its reading of manifest data sections and Kustomize literals with `configmap-secret`. Its results are unchanged.

## 0.144.0 - 2026-11-16

### Added

- `ci-oidc-trust` rule: reports, as high, AWS role trust policies that accept OIDC tokens from GitHub Actions, GitLab.com, HCP Terraform, or Buildkite without naming whose repository or project the token must come from, so a pipeline in anyone's account can assume the role. It reads `sts:AssumeRoleWithWebIdentity` statements in JSON and YAML policies, CloudFormation, Terraform, and the CDK, and reports those that check only the audience, branch, or environment, and `StringLike` subjects with a wildcard in the owner, such as `repo:*` or `repo:my-org*`. Subjects that name the owner, wildcards under `StringEquals`, computed conditions, edits whose conditions are outside the diff, and other issuers such as EKS are not reported. On 152 files that let a web identity assume a role, 13 of them trusting a CI issuer, it reports none, since each names the repository or organization; it reports the insecure GitHub trust policies in Checkov's tests that a token can match.

## 0.143.0 - 2026-11-16

### Added

- `package-install-script` rule: warns about install scripts added to packages that others install, which run code on every machine that installs the package, the way the Shai-Hulud worm and the compromised nx releases spread on npm in 2025. It reads `preinstall`, `install`, and `postinstall` in a `package.json` that is not private or a workspace root, and `setup.py` `cmdclass` hooks that replace `install`, `develop`, or `egg_info`. Native addon builds such as `node-gyp rebuild` and `prebuild-install`, `husky`, `patch-package`, messages, vendored packages, and examples are not reported. On 211 npm manifests and 414 other `package.json` and `setup.py` files, it reports 47: 42 npm packages that download or build binaries at install, uWSGI's `setup.py`, and 4 unpublished roots not marked private.

## 0.142.0 - 2026-11-16

### Added

- `agent-auto-approve` rule: reports coding agent settings committed to the repository that let the agent act without asking, which a prompt injection in an issue, a dependency, or a file can turn into commands on the machine of everyone who opens the repository with it. It reads Claude Code's `bypassPermissions`, Gemini CLI's YOLO mode, Codex's `danger-full-access` sandbox, VS Code's `chat.tools.autoApprove`, and Aider's `yes-always` (high), and `Bash(*)`, `run_shell_command` with no command, Cursor's `Shell(*)`, and a `/.*/` terminal approval (warning). Specific commands, deny lists, default modes, and example settings are not reported. On 42 coding agent settings files from popular open-source projects, it reports none, since they allow only specific commands.

## 0.141.0 - 2026-11-16

### Added

- `mcp-server-config` rule: reports risks in the MCP server configurations that coding assistants and agents read from a repository, such as `.mcp.json`, `claude_desktop_config.json`, `.cursor/mcp.json`, and `.vscode/mcp.json`: a token in `env`, headers, or arguments (high, named but never printed, and read before redaction), a server started with `npx`, `bunx`, `pnpm dlx`, `uvx`, or Docker without a fixed version, and a remote server over plain HTTP (warning). Environment and prompt references such as `${input:github_token}`, pinned versions and digests, local servers, and example configurations are not reported. On 51 MCP configurations, it reports 5, each starting a server package without a fixed version.

## 0.140.0 - 2026-11-16

### Added

- `mobile-data-protection` rule: reports mobile app data left readable to other apps, to backups, or while the device is locked: Android's `MODE_WORLD_READABLE` and `MODE_WORLD_WRITEABLE` (high), `android:allowBackup="true"` without `fullBackupContent` or `dataExtractionRules`, iOS Keychain items with `kSecAttrAccessibleAlways` in the Security framework and in KeychainAccess, keychain-swift, SwiftKeychainWrapper, and Valet, and files written with `NSFileProtectionNone`, `.noFileProtection`, or `FileProtectionType.none` (warning). Imports, definitions, wrapper libraries' option tables, comments, debug and test source sets, Xcode tests, vendored dependencies, and sample apps are not reported. On about 37,900 files from 40 open-source iOS and Android apps and Keychain libraries, it reports 22: 16 manifests that turn backups on without rules and 6 files and databases written without data protection.

## 0.139.0 - 2026-11-16

### Added

- `android-exported-component` rule: warns about Android services, broadcast receivers, and content providers that `AndroidManifest.xml` exports with `android:exported="true"` and no `android:permission`, `readPermission`, `writePermission`, or `<path-permission>`, which any app on the device can then call, and act through with this app's data and permissions. Components that only answer actions Android, Google Play services, phone makers, or Android Auto define, activities, removed components, debug, QA, and test manifests, and sample apps are not reported. On 326 manifests from 30 open-source Android apps, it reports 24, each an exported component without a permission, several of them deliberate APIs for other apps.

## 0.138.0 - 2026-11-16

### Added

- `workflow-credential-exposure` rule: reports, as high, GitHub Actions workflows that hand out their token. It reads `actions/checkout` before v6 without `persist-credentials: false` together with `actions/upload-artifact` before v4.4, or with `include-hidden-files: true`, uploading the whole workspace, whose `.git/config` holds the token, and `ACTIONS_ALLOW_UNSECURE_COMMANDS: true`, which lets any printed text set environment variables and the path for later steps. Versions come from the ref or the comment after a commit hash. Newer action versions, uploads of build folders, example workflows, and test fixtures are not reported. On about 3,100 workflows, it reports none, so detection is covered by the unit tests.

## 0.137.0 - 2026-11-16

### Added

- `ci-config-secret` rule: reports, as high, tokens, passwords, and keys written into CI pipelines instead of read from the CI's secrets, where they are committed to the repository and the CI cannot mask them in logs. It reads GitHub Actions `env:` maps and `with:` inputs, GitLab CI and Azure Pipelines `variables:`, CircleCI, Drone, Woodpecker, Buildkite, and AppVeyor `environment:`, Travis `env:`, and Jenkins `environment {}` blocks, names only the variables, never the values, and reads them before redaction. Secret references such as `${{ secrets.NAME }}`, names of secrets kept elsewhere, Jenkins credential IDs, FOSSA's push-only keys, service containers and test database passwords, placeholders, and example pipelines are not reported. On about 3,280 CI files, including about 3,100 GitHub Actions workflows, it reports 5.

### Changed

- The secret rules that read values, `deployment-env-secret`, `iac-hardcoded-password`, and `app-config-secret`, also skip `s3cr3t`, `passw0rd`, MinIO's `minioadmin` and `minio123`, and values with `foo` in them. Their corpus results are unchanged.

## 0.136.0 - 2026-11-16

### Added

- `app-config-secret` rule: reports, as high, passwords, tokens, and keys written into an app's configuration, which are committed to the repository and shared by every environment that reads the file. It reads Spring Boot's `application.properties` and `application.yml`, ASP.NET's `appsettings.json`, connection strings, and `web.config`, Django settings and literal `os.environ.get` defaults, Rails' `database.yml` outside development and test, Laravel's `config/*.php` and literal `env()` defaults, and node-config's production files. It names only the settings, never the values, and reads them before redaction. Environment placeholders, Jasypt and Spring Cloud Config encrypted values, placeholders, development profiles and sections, examples, and tests are not reported. On about 2,520 config files from 53 apps and the earlier corpora, it reports 52, each a committed credential.

### Changed

- `deployment-env-secret` and `iac-hardcoded-password` also skip empty values followed by a comment, dotted module paths, instructions written in Chinese, Japanese, or Korean, and values that repeat their own name, which they share with the new rule. Their corpus results are unchanged.

## 0.135.0 - 2026-11-06

### Added

- `iac-hardcoded-password` rule: reports, as high, passwords, tokens, and keys written into infrastructure code, which are committed to the repository and shared by every environment built from it. It reads Terraform and Terragrunt attributes such as `password` and `master_password`, `.tfvars` values, and secret variables' defaults, CloudFormation properties such as `MasterUserPassword` and secret parameters' `Default`, and Ansible `group_vars`, `host_vars`, and inventory variables such as `ansible_password`. It names only the settings, never the values, and reads them before redaction. Variables, references, generated passwords, `!Ref` and dynamic references, Ansible Vault, variables that name where a secret is kept, placeholders, inline CloudFormation code, examples, and tests are not reported. On about 144,800 files, including about 17,100 Terraform files, 1,070 CloudFormation templates, and 366 Ansible inventory and variable files, it reports one sample inventory setting.

### Changed

- `deployment-env-secret` also skips test and example values, defaults such as `password1`, storage paths, and time units, which it shares with the new rule. Its corpus results are unchanged.

## 0.134.0 - 2026-11-06

### Added

- `deployment-env-secret` rule: reports, as high, passwords, tokens, and keys written in plain text into a deployment's environment, where they are committed to the repository and show to anyone who can read the deployment. It reads Kubernetes and Cloud Run `env` entries with a literal `value`, ECS and Terraform `environment` name and value pairs, `environment` in production Compose files, and App Engine, Cloud Foundry, and Helm values `env` maps, names only the variables, never the values, and reads them before redaction. `secretKeyRef` and secret store references, templated values, placeholders and local defaults, settings such as `*_PASSWORD_FILE`, development Compose files, CI pipelines, examples, and tests are not reported. On about 106,600 YAML, Terraform, and HCL files, it reports 9: Kong's Postgres variants, Emissary's Datadog API key, Jenkins X's WhiteSource tokens, and Loki's production MinIO password.

## 0.133.0 - 2026-11-06

### Added

- `kubernetes-secret-values` rule: reports, as high, Kubernetes Secret manifests committed with credentials in `data` or `stringData`, and Kustomize `secretGenerator` literals, whose values anyone who can read the repository can decode. It reads keys that name a password, token, or key, private keys, URLs with a password, and config files with a credential line, decodes `data`'s base64 first, and names only the keys, never the values. The values are read before redaction, and files matched by `ignorePaths` are checked too. Non-secret keys such as `username` and `tls.crt`, templated values, placeholders, SOPS and Sealed Secrets, service account tokens, examples, quick starts, and tests are not reported. On about 37,500 YAML files from 103 Kubernetes projects, including 1,261 Secret manifests, it reports 15: sample Secrets with default passwords, committed TLS private keys, config files with credentials, and one doubly encoded placeholder.

## 0.132.0 - 2026-11-06

### Added

- `untrusted-model-code` rule: warns about model loading that runs code from the model's files, which the model's publisher, someone who takes over their account, or anyone who can replace a file in storage can use to run code in the process. It reads Hugging Face's `trust_remote_code=True` in Python, `--trust-remote-code` for vLLM, SGLang, Text Generation Inference, and lm-evaluation-harness in scripts, Dockerfiles, Compose and Kubernetes files, `trust_remote_code: true` in settings files and `TRUST_REMOTE_CODE=true`, PyTorch's `weights_only=False`, NumPy's `allow_pickle=True` on loads, and Keras' `safe_mode=False` and `enable_unsafe_deserialization()`. Revisions pinned to a commit hash, safe defaults, variables, definitions, docstrings, messages, notebooks, examples, and tests are not reported. On about 69,500 files from 149 machine learning and LLM packages, it reports 899, each a real use, 744 of them XTuner's and OpenCompass' model configs.

### Changed

- `llm-code-execution` also skips switches named in a message that a previous line continues with a trailing backslash.

## 0.131.0 - 2026-11-06

### Added

- `llm-code-execution` rule: reports, as high, LLM agents set up to run the code or commands the model writes directly on the host, where instructions hidden in a chat message, document, web page, or tool result can make the agent run an attacker's commands. It reads LangChain's `allow_dangerous_code=True` and `allow_dangerous_tools=True`, Python and shell tools such as `PythonREPLTool`, `PythonAstREPLTool`, `ShellTool`, and `BashProcess` created in the code, AutoGen's `"use_docker": False` and `LocalCommandLineCodeExecutor`, CrewAI's `code_execution_mode="unsafe"`, smolagents' `additional_authorized_imports=["*"]`, and Open Interpreter's `auto_run`. Docker and remote sandboxes, imports, definitions, docstrings, error messages, notebooks, examples, and tests are not reported. On about 18,800 Python and YAML files from 81 agent frameworks and apps, it reports 29: Open Interpreter's default profiles, AutoGen setups that run code on the host, Devon's local shell tool, and the frameworks' own code that creates these tools once a caller asks for them.

## 0.130.0 - 2026-11-06

### Added

- `session-id-in-url` rule: warns about web apps set to carry the session ID in URLs, where it ends up in logs, browser history, and Referer headers, and where a link can fix a victim's session to an ID an attacker knows. It reads Spring Boot's `tracking-modes` with `url`, the Servlet API's `URL` tracking mode in `web.xml` and code, Apache Shiro's `sessionIdUrlRewritingEnabled`, PHP's `session.use_trans_sid` and `session.use_only_cookies`, ASP.NET's cookieless sessions and forms authentication, and Rack's and Rails' `cookie_only: false`. Cookie-only settings, other keys' `url` list items, development settings, and tests are not reported. On about 110,100 Java, PHP, Ruby, and settings files, including about 28,300 from Java web frameworks and apps, it reports none.

## 0.129.0 - 2026-11-06

### Added

- `iam-privilege-escalation` rule: reports, as high, IAM statements that allow, on every resource and with no condition, actions that let the holder make themselves an administrator, such as `iam:PassRole`, `iam:AttachUserPolicy`, `iam:CreatePolicyVersion`, `iam:CreateAccessKey`, `iam:UpdateAssumeRolePolicy`, `iam:*`, and `sts:AssumeRole`, in JSON, YAML, CloudFormation, Terraform, and the CDK. Named resources, conditions such as `iam:PassedToService`, `Deny` statements, read-only actions, trust policies, examples, and tests are not reported. On about 383,800 settings and source files, including about 1,140 that name these actions, it reports one, Chalice's deployment pipeline policy with `iam:PassRole` on every role.

### Changed

- `public-resource-policy` and `iam-privilege-escalation` share the code that finds a policy statement's lines, which now also stops at Terraform's `dynamic "statement"` and `content` blocks.

## 0.128.0 - 2026-11-06

### Added

- `ci-script-injection` rule: reports CI pipelines outside GitHub Actions that paste a value a pull request's author chooses, such as a commit message, branch name, or title, into a script before the shell runs it, so a crafted title runs its own commands with the pipeline's secrets. It reads Azure Pipelines' `$(Build.SourceVersionMessage)`, `$(System.PullRequest.SourceBranch)`, and `$(Build.RequestedFor)` in script steps, Jenkins' `${env.CHANGE_TITLE}`, `${CHANGE_BRANCH}`, and the pull request plugins' variables in double-quoted `sh`, `bat`, and `powershell` strings, Drone's and Woodpecker's `${DRONE_COMMIT_MESSAGE}` and `${CI_COMMIT_MESSAGE}` in `commands`, and CircleCI's commit message parameters in `run` steps. Environment variables, single-quoted and escaped references, values outside scripts, and GitHub Actions, which `workflow-risk` reads, are not reported. On 137 Jenkins, Azure Pipelines, Drone, Woodpecker, and CircleCI files, it reports none.

## 0.127.0 - 2026-11-06

### Added

- `polymorphic-deserialization` rule: reports deserializer settings that let the data being read name the classes to create, which public gadget chains turn into running code on the server. It reads Jackson's `enableDefaultTyping` and `activateDefaultTyping` with `LaissezFaireSubTypeValidator`, fastjson's and fastjson2's autoType, XStream's `AnyTypePermission.ANY`, Newtonsoft.Json's `TypeNameHandling` without a serialization binder, .NET's `SimpleTypeResolver`, Kryo without class registration, Spring's HTTP invoker, Oj's object mode, and `jsonpickle.decode`. Type allowlists, safe modes, fastjson's own checks of the feature, docstrings, examples, and tests are not reported. On about 145,800 Java, .NET, Ruby, Python, and settings files, including about 12,100 from serialization libraries and the Java services that use them, it reports 12, among them Seata's undo log and saga parsers and fastjson's Redis serializer.

## 0.126.0 - 2026-11-06

### Added

- `saml-validation-disabled` rule: reports SAML service providers set to skip checks on login responses. Signature and schema checks off, as high, let anyone forge or alter a response and sign in as any user: gosaml2's `SkipSignatureValidation`, Keycloak's `validateSignature: false`, node-saml's and passport-saml's `wantAssertionsSigned` and `wantAuthnResponseSigned` both off, pysaml2's signature switches, and samlify's schema validator replaced by one that accepts everything. Audience, destination, and strict checks off, as a warning: python3-saml's and php-saml's `strict: false` and ruby-saml's `skip_audience` and similar options. Single switches that still require a signature, other tools' `strict` and `validateSignature`, a library's own defaults, docstrings, examples, and tests are not reported. On about 337,500 source and settings files, including about 30,800 from SAML libraries and the apps that use them, it reports none.

## 0.125.0 - 2026-11-05

### Added

- `unpinned-deploy-image` rule: warns about deployments that run a container image with no tag or with `latest`, so each restart or new node can pull a different image, including one pushed from a compromised registry account, and a rollback cannot return to the image that ran before. It reads `image:` in Kubernetes manifests and Helm templates, Compose files under production paths, ECS task definitions and Cloud Run services, and Terraform's Kubernetes, Docker, ECS, and Cloud Run resources. Version tags, digests, templates and variables, `ko://` references, Helm values with a separate tag or registry, Kustomize bases and kubebuilder's `config` folders, development Compose files, block text, CI, benchmarks, examples, and tests are not reported. On about 55,900 YAML, JSON, and Terraform files, including about 4,700 with images, it reports 44 manifests their users apply as they are, such as kube-bench's Jobs, Flux's credential sync integrations, and Tempo's compiled manifests.

## 0.124.0 - 2026-11-05

### Added

- `plain-http-endpoint` rule: warns about load balancers, CDNs, and app platforms set to serve plain HTTP without redirecting it to HTTPS, so anyone on the network path can read and change pages, cookies, and credentials. It reads CloudFront's `allow-all` viewer protocol policy in Terraform, CloudFormation, and the CDK, new ALB listeners on `HTTP` whose actions do not redirect, Azure's `https_only = false` and storage accounts without HTTPS-only traffic, App Engine's `secure: optional` and `never`, and ingress-nginx's `ssl-redirect: "false"`. HTTPS settings, redirecting listeners, edits to existing listeners, module listeners their callers turn on, the CDK's own enum, examples, and tests are not reported. On about 311,300 settings and source files, including about 34,600 from load balancer, CDN, and platform tools, it reports one, the HTTP listener in Filebeat's ELB module test setup.

## 0.123.0 - 2026-11-05

### Added

- `public-resource-policy` rule: reports AWS resource policies with a statement that allows every principal and has no condition, which grants its actions to anonymous callers and every other AWS account. It reads `"Principal": "*"` and `{"AWS": "*"}` in JSON, YAML, and CloudFormation policies, Terraform's `principals { identifiers = ["*"] }` and `aws_lambda_permission`'s `principal = "*"`, and the CDK's `AnyPrincipal` and `StarPrincipal`, as high when the statement writes, decrypts, or runs code and as a warning when it only reads. `Deny` statements, conditions such as `aws:PrincipalOrgID` or `aws:SourceArn`, Lambda function URL permissions, named principals, docstrings, snapshots, examples, and tests are not reported. On about 277,700 settings and source files, including about 3,800 with policies from Terraform and Cloud Posse modules, AWS Solutions Constructs, the CDK, and serverless frameworks, it reports none.

## 0.122.0 - 2026-11-05

### Added

- `broker-plaintext-auth` rule: warns about logins to message brokers and caches over connections without TLS, which send the password or token in the clear to anyone on the network path. It reads Kafka's `SASL_PLAINTEXT` in client settings, environment variables, Java, and Python, in advertised listeners on other hosts, and in listener maps, KafkaJS's `sasl` next to `ssl: false`, and `amqp://`, `redis://`, `mqtt://`, and `nats://` URLs with a password, and mqtt.js logins, to hosts that are not local. Kerberos-only setups, local and container hosts, placeholders, Kafka's default listener map and bind addresses, docstrings, examples, and tests are not reported. On about 292,000 source and settings files, including about 38,500 from Kafka and broker clients and tools, it reports two, Metricbeat's Kafka module settings that log in with `SASL_PLAINTEXT` and `PLAIN`.

## 0.121.0 - 2026-11-05

### Added

- `public-cluster-api` rule: warns about managed Kubernetes clusters whose API is open to every address on the internet, so anyone can reach the control plane, try leaked credentials against it, and use API server flaws before a patch. It reads `0.0.0.0/0` in EKS's `public_access_cidrs`, the EKS module's and CloudFormation's equivalents, and eksctl's `publicAccessCIDRs`, GKE's `master_authorized_networks_config`, and AKS's `authorized_ip_ranges`, and new EKS clusters with a public endpoint and new GKE and AKS clusters that have no address list and no private endpoint. Variables, module defaults, edits to existing clusters, other address lists such as security groups', examples, and tests are not reported. On about 44,300 Terraform, YAML, and JSON files, including about 1,100 that define clusters in eksctl, kops, Cluster API, the EKS and GKE modules, and the cloud providers, it reports none.

## 0.120.0 - 2026-11-05

### Added

- `ops-tool-auth` rule: reports operations tools started without login, which deploy code, run scripts, read secrets, or delete data for anyone who reaches them. It reads Jenkins with security off, Airflow's and Superset's public `Admin` role, and Vault's development server, as high, and the Kubernetes Dashboard's skipped login, Argo CD's anonymous access and `--disable-auth`, Prometheus's admin API, Consul's allow-by-default ACLs, Traefik's insecure API, etcd's `ALLOW_NONE_AUTHENTICATION`, and Kong's Admin API on every interface, as warnings, including Kubernetes' `name` and `value` environment pairs. Development branches of Helm templates, the same keys in other tools, flag descriptions, end-to-end tests, `hack` scripts, docs, and tests are not reported. On about 95,500 files, including about 32,000 from operations tools, it reports four, all in Vault's own repository, whose Dockerfiles default to the development server.

## 0.119.0 - 2026-11-05

### Added

- `mesh-mtls-disabled` rule: warns about service meshes set to turn mutual TLS off or to accept plaintext next to it, so traffic between services can be read or changed and any pod can call a service without a mesh identity. It reads Istio's `PeerAuthentication` with `DISABLE` or `PERMISSIVE`, also per port, `DestinationRule`s that turn TLS off for hosts in the cluster, and `enableAutoMtls: false` in the mesh config, Consul's permissive mutual TLS mode and the mesh switch that allows it, and Kuma's permissive mTLS backends. Strict modes, other resources' modes, external hosts, other projects' `enableAutoMtls` options, CRD descriptions, examples, and tests are not reported. On about 35,300 YAML, JSON, HCL, and Terraform files, including about 16,900 from Istio, Consul, Kuma, Linkerd, Kiali, and other service mesh tools, it reports one, Knative's `PERMISSIVE` webhook port.

## 0.118.0 - 2026-11-05

### Added

- `unconfined-container` rule: warns about containers that run without their seccomp, AppArmor, or SELinux sandbox, which blocks the kernel interfaces most container escapes use. It reads Kubernetes' `seccompProfile` and `appArmorProfile` with `type: Unconfined`, the older `unconfined` seccomp and AppArmor annotations, `seLinuxOptions` with `type: spc_t`, Docker's and Podman's `seccomp=unconfined`, `apparmor=unconfined`, `systempaths=unconfined`, and `label=disable` in `--security-opt`, Compose's `security_opt`, Ansible's `security_opts`, and `runArgs`, and the Terraform Kubernetes and Docker providers. Default and custom profiles, other `type: Unconfined` keys, schemas that list allowed values, CI, dev containers, examples, and tests are not reported. On about 19,800 files of Kubernetes agents and container tools, it reports nine, mostly eBPF agents such as Cilium, Tetragon, and Inspektor Gadget, plus the Zabbix agent's Ansible role and Podman's lint container.

## 0.117.0 - 2026-11-05

### Added

- `ssh-server-config` rule: reports SSH servers set to accept password logins, root logins with a password, or empty passwords, the last as high, since bots try common passwords on every SSH server they reach. It reads `PasswordAuthentication yes`, `PermitRootLogin yes`, and `PermitEmptyPasswords yes` in `sshd_config`, its drop-ins and templates, and as written to it by Dockerfiles, scripts, Ansible, and ConfigMaps through `sed`, `echo >>`, `tee`, `line:`, heredocs, and `sshd -o`, cloud-init's `ssh_pwauth: true` and `disable_root: false`, and Azure VMs with `disable_password_authentication = false` in Terraform, ARM templates, and Bicep. `Match` blocks, `PermitRootLogin prohibit-password`, searches such as `grep` and Ansible's `regexp:`, the ssh client's own options, throwaway machines such as Vagrant, Test Kitchen, and Molecule, examples, and tests are not reported. On about 13,200 Dockerfiles, scripts, and YAML, Terraform, and config files of infrastructure tools, it reports two, both in oVirt's Hosted Engine role, which turns on root logins with a password for the engine VM.

## 0.116.0 - 2026-11-05

### Added

- `dev-console-exposed` rule: reports developer consoles and debug toolbars turned on outside development, which show SQL queries, settings, and secrets to whoever opens them and, for some, run SQL or code on the server. It reads Spring Boot's H2 console, as high with `web-allow-others=true`, and DevTools' remote secret, Rails' `web_console.development_only = false` and web console permissions for every address, the Django Debug Toolbar's `SHOW_TOOLBAR_CALLBACK` returning `True`, Flask-DebugToolbar's `DEBUG_TB_ENABLED`, and Laravel's `APP_DEBUG` and `DEBUGBAR_ENABLED` in production `.env` files and `'debug' => true` in `config/app.php`. Development settings and profiles, blocks behind a debug or development check, Ruby heredocs, and tests are not reported. On about 53,500 Spring Boot settings files and Python and Ruby files of web frameworks and apps, it reports none.

## 0.115.0 - 2026-11-05

### Added

- `unauthenticated-function` rule: warns about serverless functions that anyone on the internet can call without authentication, so unless the function checks each caller itself, anyone can run it and run up its bill. It reads AWS Lambda function URLs with `authorization_type = "NONE"`, `AuthType: NONE`, or the CDK's `FunctionUrlAuthType.NONE`, the Serverless Framework's `url: true`, Cloud Run and Cloud Functions deployed with `--allow-unauthenticated`, and Azure Functions with an anonymous auth level in `function.json`, Python, JavaScript, C#, and Java. Authenticated functions, API Gateway methods, docstrings, examples, and tests are not reported. On about 118,400 files of serverless frameworks, SDKs, and apps, it reports none.

## 0.114.0 - 2026-11-05

### Added

- `insecure-package-source` rule: reports package managers set to skip signature or checksum checks, as high, such as apt's `--allow-unauthenticated` and `[trusted=yes]`, yum's and dnf's `gpgcheck=0` and `--nogpgcheck`, Ansible's `disable_gpg_check`, `rpm --nodigest`, apk's `--allow-untrusted`, and Go's `GOSUMDB=off`, and to download packages over HTTP or without TLS checks, as a warning, such as pip's `--trusted-host` and HTTP indexes, npm and Yarn HTTP registries, Maven and Gradle HTTP repositories, Docker's `insecure-registries`, NuGet, Composer, RubyGems, conda, and `GOINSECURE`. Anyone on the path can then swap in a package that runs code in the build and the app. Local mirrors, other commands' flags, and HTTP URLs that are not package sources are not reported. On about 11,300 build files, it reports nine, such as Grafana's Ansible roles installing RPMs with `disable_gpg_check: true`.

## 0.113.0 - 2026-11-05

### Added

- `host-path-mount` rule: reports containers that mount the host's root, system folders such as `/etc`, `/proc`, `/sys`, and `/dev`, kubelet, Docker, containerd, CRI-O, and etcd state, or credential folders such as `~/.ssh`, `~/.aws`, and `~/.kube`, which lets anyone who takes over the container read the host's secrets and, where the mount is writable, take over the host. It reads Kubernetes and Helm `hostPath`, Compose volumes, `docker run -v` and `--mount`, and Terraform's `host_path`. Writable mounts are high and read-only ones a warning, including Kubernetes volumes whose every `volumeMounts` entry is `readOnly: true`. Log folders, the Docker socket, which `privileged-container` reports, CI, Molecule, and development setups are not reported. On about 9,100 manifests, Helm templates, and scripts from Kubernetes agents and Ansible's collections, it reports 20, such as Cilium's agent, the CSI hostpath driver, Velero's node agent, and kube-bench's jobs.

## 0.112.0 - 2026-11-05

### Added

- `static-root-exposure` rule: warns about static file handlers that serve the project's own folder, which lets anyone download the source code, `.env` files, and the `.git` folder. It reads `express.static`, serve-static, koa-static, sirv, and `@fastify/static` given `__dirname`, `process.cwd()`, `.`, or `..`, Flask's `static_folder`, Starlette's `StaticFiles`, Django's `document_root: BASE_DIR`, aiohttp's `add_static`, Go's `http.FileServer(http.Dir("."))` and Gin's, Echo's, and Fiber's `Static`, Sinatra's `public_folder`, and Spring Boot's `static-locations` at the classpath root. Public folders, folders served only in development, development servers, and tests are not reported. On about 94,800 files of web frameworks, static servers, and apps, it reports none.

## 0.111.0 - 2026-11-04

### Added

- `weak-oauth-flow` rule: warns about OAuth and OpenID Connect sign-in set up in ways RFC 9700 and OAuth 2.1 rule out, which let an attacker steal tokens or authorization codes, or sign a victim in to the attacker's account. It reads the implicit flow (`response_type=token`, Keycloak's `implicitFlowEnabled`, IdentityServer's `AllowAccessTokensViaBrowser`, Spring's `authorization-grant-type: implicit`, and Azure AD's `oauth2AllowImplicitFlow`), the state check turned off (`state: false`, OmniAuth's `provider_ignores_state`, and next-auth's `checks: ['none']`), PKCE turned off, and redirect URIs that accept any address in Keycloak exports and Terraform. Libraries that choose a flow behind a condition, flows defined as class attributes or constants, and docstrings are not reported. On about 103,400 files, it reports three: next-auth's Salesforce provider and pm2's command-line login.

## 0.110.0 - 2026-11-04

### Added

- `plaintext-credentials` rule: warns about logins sent over FTP, SMTP, LDAP, and Telnet without TLS, which sends the username and password in plain text. It reads FTP clients without FTPS in Python, Node.js, Java, Go, PHP, Ruby, and .NET, SMTP logins without STARTTLS in smtplib, nodemailer, JavaMail, PHPMailer, and .NET's `SmtpClient`, LDAP binds on `ldap://` without StartTLS in python-ldap, ldap3, ldapjs, ldapts, JNDI, go-ldap, PHP, and net-ldap, and Telnet clients. Clients for local servers, clients chosen by a protocol or TLS option, and clients without a login are not reported. On about 93,600 files of FTP, mail, LDAP, and network automation libraries and apps, it reports one: Ansible's `ansible.netcommon.telnet` action.

## 0.109.0 - 2026-11-04

### Added

- `database-tls-disabled` rule: warns about connections to databases on other hosts with TLS turned off or the server's certificate unchecked, which sends the database password and every query and result across the network where anyone on the path can read them. It reads Postgres's `sslmode=disable` in URLs and libpq DSNs, JDBC URLs for MySQL, MariaDB, Postgres, and SQL Server, MySQL URLs and Go DSNs with `tls=false`, MongoDB URIs with `tls=false` or `tlsAllowInvalidCertificates=true`, SQL Server connection strings with `Encrypt=False` or `TrustServerCertificate=True`, and tedious and node-mssql options. Localhost, container service names, Kubernetes and `.internal` hosts, placeholders, and documentation hosts are not reported. On about 95,900 files of database drivers, ORMs, migration tools, and apps, it reports none.

## 0.108.0 - 2026-11-04

### Added

- `hardcoded-crypto-key` rule: reports, as high risk, encryption and MAC keys written in the code, directly or through a name assigned one, so anyone who can read the code or the built app can decrypt the data and forge what the key protects. It reads Node.js `createCipheriv`, `createHmac`, and WebCrypto's raw `importKey`, CryptoJS passphrases, PyCryptodome, pyca/cryptography's Fernet and AEAD classes, Python's `hmac`, Java's and Kotlin's `SecretKeySpec`, Go's `aes.NewCipher` and `hmac.New`, .NET's cipher `Key` and HMAC classes, PHP's `openssl_encrypt`, `hash_hmac`, and libsodium, and Ruby's OpenSSL. Like the other secret rules, it runs before redaction. Keys from settings, key stores, or random bytes, keys built from other values, filler an algorithm replaces, template placeholders, examples, and tests are not reported. On about 79,200 files of encryption libraries and apps, it reports none.

## 0.107.0 - 2026-11-04

### Added

- `spoofable-client-ip` rule: warns about client addresses taken from `X-Forwarded-For` without checking which proxy added them, which lets a client pick its own address and get around IP allowlists, rate limits, and lockouts. It reads Express's `trust proxy` set to `true`, Fastify's `trustProxy: true`, the first entry of the header or the whole header with the socket address as a fallback in JavaScript, Python, Go, Java, Ruby, PHP, and C#, ASP.NET Core's `KnownProxies.Clear()`, Gin's `SetTrustedProxies` with `0.0.0.0/0`, Tomcat's `internal-proxies=.*`, nginx's `set_real_ip_from 0.0.0.0/0`, Apache's `RemoteIPTrustedProxy 0.0.0.0/0`, and Traefik's `forwardedHeaders.insecure`. Hop counts and proxy addresses, the last entry, lists walked from the right, headers the app sets or only logs, and settings behind a proxy option are not reported. On about 86,600 files, it reports nine, such as Sentry's integrations, Puma's logs, Mezzanine's `ip_for_request`, and Flask-Login's session identifier.

## 0.106.0 - 2026-11-04

### Added

- `weak-key-size` rule: reports RSA, DSA, and Diffie-Hellman keys shorter than 2048 bits, as high below 1024 bits, and elliptic curves of 192 bits or fewer, such as `secp192r1`. Anyone who breaks such a key can forge what it signs and read what it encrypts. It reads Node.js crypto, WebCrypto, node-forge, node-rsa, selfsigned, and pem, cryptography, PyCryptodome, and Paramiko, Go's `rsa.GenerateKey` and `dsa.L1024N160`, Java's `KeyPairGenerator`, `RSAKeyGenParameterSpec`, and `ECGenParameterSpec`, .NET's RSA and DSA classes, Ruby's and PHP's OpenSSL bindings, `openssl`, `ssh-keygen`, and `keytool` commands, Terraform's `tls_private_key`, and cert-manager certificates. Sizes in variables, AES and HMAC key sizes, elliptic curve sizes, curves a library only lists, and test helper packages are not reported. On about 83,000 files, it reports two, both 1024-bit DSA keys their protocols require: asyncssh's DSA keys and Go's Off-the-Record package.

## 0.105.0 - 2026-11-04

### Added

- `directory-listing` rule: warns about web servers and static file handlers set to list the files in a folder, which lets anyone browse backups, uploads, source maps, and configuration files that no page links to. It reads nginx's `autoindex on`, Apache's `Options Indexes`, `+Indexes`, and `All`, lighttpd's `dir-listing`, Caddy's `file_server browse`, IIS's `directoryBrowse`, Tomcat's and Jetty's `listings` and `dirAllowed`, serve-index, `@fastify/static`'s `list: true`, Django's `show_indexes`, ASP.NET Core's `UseDirectoryBrowser()`, and `Rack::Directory`, in server configuration, Kubernetes, Helm, and Ansible templates, and code. Listing behind an environment check, development setups, and other options with similar names are not reported. On about 74,300 files, it reports seven, each turning listing on: Apache httpd's default configuration templates and browser-sync's and live-server's development servers.

## 0.104.0 - 2026-11-03

### Added

- `subresource-integrity` rule: warns about `<script>` tags, stylesheets, and module preloads loaded from public CDNs, such as cdnjs, jsDelivr, unpkg, esm.sh, `code.jquery.com`, BootstrapCDN, and Google Hosted Libraries, without an `integrity` hash. Without the hash, a compromised package, publisher account, or CDN runs its code in every visitor's page. It reads HTML pages, templates, components, and HTML written into strings in code, and tags that span several lines. Tags with a hash, Vue's `:integrity`, and JSX's `integrity={...}`, your own files, scripts that cannot carry a hash, such as analytics and payment SDKs, links that load nothing, and example pages are not reported. On about 62,000 files, it reports 25, each a CDN tag without a hash, such as GraphQL Yoga's and Ariadne's GraphQL pages, Django Ninja's API docs, Rails' route visualizer, and MkDocs' built-in themes.

## 0.103.0 - 2026-11-03

### Added

- `error-details` rule: warns about stack traces and exception details sent to clients, which show whoever triggers an error file paths, library versions, queries, and sometimes secrets. It reads `err.stack` in Express, Koa, Fastify, and Fetch API responses, `traceback.format_exc()` in Flask, Django, FastAPI, aiohttp, and Tornado responses, `printStackTrace` to a servlet's or JSP's writer, Go's `debug.Stack()` written to the response, Ruby backtraces in `render`, PHP traces echoed or returned as JSON, and C# stack traces in action results, and PHP's `display_errors = On`, Spring Boot's `include-stacktrace: always` and `include-exception: true`, ASP.NET's `customErrors mode="Off"` and other detailed error settings, Apollo Server's `includeStacktraceInErrorResponses: true`, and GraphQL Yoga's `maskedErrors: false`. Details behind an environment check, traces kept in logs, and development and debug settings are not reported. On about 59,200 files, it reports one: Sails' router for virtual requests, which sends `err.stack` with its 400 responses.

## 0.102.0 - 2026-11-03

### Added

- `service-auth-disabled` rule: reports services started with authentication turned off. High: the Docker daemon on `tcp://0.0.0.0:2375` and Jupyter with an empty token, which let anyone who reaches them run code on the host. Warning: Elasticsearch's `xpack.security.enabled: false` and OpenSearch's security plugin turned off, Redis's `protected-mode no`, MongoDB's `--noauth`, Postgres's `POSTGRES_HOST_AUTH_METHOD=trust` and `trust` in `pg_hba.conf`, MySQL's and MariaDB's empty passwords and `skip-grant-tables`, Grafana's anonymous admins, RabbitMQ's `loopback_users.guest = false`, Kafka's and ZooKeeper's open ACLs, and the kubelet's anonymous access. CI service containers, dev containers, Compose overrides, Testcontainers, and development setups are not reported. On about 59,300 files, it reports none.

## 0.101.0 - 2026-11-03

### Added

- `grpc-plaintext` rule: warns about gRPC channels and servers set up without TLS to hosts other than localhost, such as grpcio's `insecure_channel` and `add_insecure_port("[::]:...")`, grpc-go's `WithInsecure()` and `insecure.NewCredentials()`, grpc-java's `usePlaintext()`, grpc-js's `createInsecure()`, and .NET's `ChannelCredentials.Insecure`. Credentials in request metadata then cross the network in plain text. Local targets, plaintext behind a condition, as a fallback, or next to a TLS option, and the libraries' own definitions are not reported. On about 31,800 files of gRPC libraries and clients, it reports two: Dapr's actor runtime server and grpc-go's profiling command.

## 0.100.0 - 2026-11-03

### Added

- `ssh-host-key` rule: warns about SSH connections that accept any host key, such as `StrictHostKeyChecking=no` and `UserKnownHostsFile=/dev/null` in scripts, CI workflows, and Dockerfiles, Ansible's `host_key_checking = False`, Paramiko's `AutoAddPolicy()`, asyncssh's `known_hosts=None`, Go's `ssh.InsecureIgnoreHostKey()`, JSch's `"StrictHostKeyChecking", "no"`, sshj's `PromiscuousVerifier`, ssh2's `hostVerifier: () => true`, net-ssh's `verify_host_key: :never`, and SSH.NET's `CanTrust = true`. Anyone who can intercept the connection can then pose as the server. Settings behind a condition, library calls inside strings, the libraries' own definitions, and docstrings are not reported. On about 31,500 files, it reports three: Fabric's default `AutoAddPolicy()`, Capistrano's Git SSH wrapper, and Ansible's `accept_hostkey` constant.

## 0.99.0 - 2026-11-03

### Added

- `brute-force-protection` rule: warns about login rate limits and account lockout turned off, or loosened to 100 or more failed attempts, such as django-axes' `AXES_ENABLED = False`, django-ratelimit's and Flask-Limiter's switches, `Rack::Attack.enabled = false`, Devise's `lock_strategy = :none`, ASP.NET Core Identity's `lockoutOnFailure: false`, which its scaffolding uses by default, express-rate-limit's `skip: () => true`, NestJS's `@SkipThrottle()` on login controllers, and Keycloak's `"bruteForceProtected": false`. Limiters that skip only some requests, libraries reading their own settings, and test settings are not reported. On about 27,900 source and configuration files, it reports none.

## 0.98.0 - 2026-11-03

### Added

- `open-access` rule: flags, as high risk, authentication turned off for a whole app, such as Spring Security's `anyRequest().permitAll()` or `requestMatchers("/**").permitAll()`, Django REST Framework's `DEFAULT_PERMISSION_CLASSES` with `AllowAny`, Flask-Login's `LOGIN_DISABLED = True`, `skip_before_action :authenticate_user!` in `ApplicationController`, ASP.NET Core's `[AllowAnonymous]` on a controller and `MapControllers().AllowAnonymous()`, and Laravel's `withoutMiddleware("auth")`, and database rules that let anyone read or write: Firebase's `allow read, write: if true`, Realtime Database's `".write": true`, and Postgres or Supabase's `disable row level security` and write policies with `using (true)`. Single public routes, conditional rules, and public `select` policies are not reported. On about 8,700 relevant files of frameworks and apps, it reports none.

## 0.97.0 - 2026-11-03

### Added

- `long-session` rule: warns about sessions and access tokens given a lifetime longer than 30 days, such as jsonwebtoken's `expiresIn: "365d"`, jose's `setExpirationTime("1y")`, an express-session cookie with a one-year `maxAge`, next-auth's session `maxAge`, Django's `SESSION_COOKIE_AGE`, Simple JWT's `ACCESS_TOKEN_LIFETIME`, Flask-JWT-Extended's `JWT_ACCESS_TOKEN_EXPIRES`, Rails' `expire_after: 1.year`, Devise's `timeout_in`, Go JWT claims, and jjwt expirations. A stolen token keeps working that long, and a JWT cannot be revoked. Durations are read in each framework's unit, and refresh and "remember me" tokens are not reported. The lines are found before redaction. On about 26,500 source files of authentication libraries and apps, it reports none.

## 0.96.0 - 2026-11-03

### Added

- `token-storage` rule: warns about auth tokens kept where other code can read them, such as `localStorage.setItem("accessToken", ...)`, `sessionStorage.setItem("jwt", ...)`, `localStorage.token = ...`, React Native's `AsyncStorage.setItem("@auth_token", ...)`, Android's `putString("access_token", ...)` outside EncryptedSharedPreferences, and iOS's `UserDefaults` with `forKey: "authToken"`. One cross-site scripting bug can then send the token to an attacker, and the mobile stores are unencrypted files. CSRF, push, and device tokens, reading tokens back, and secure storage are not reported. The lines are found before redaction. On about 26,500 source files of authentication libraries and apps, it reports one: Nuxt Content's `previewToken` in `sessionStorage`.

## 0.95.0 - 2026-11-03

### Added

- `request-size-limit` rule: warns about request body limits turned off, or raised to 100 MB or more for parsers that read the whole body into memory, such as `express.json({ limit: '1gb' })`, `bodyParser.text({ limit: Infinity })`, Fastify's `bodyLimit`, koa-body's `jsonLimit`, Multer's `fileSize: Infinity`, nginx's `client_max_body_size 0`, Django's `DATA_UPLOAD_MAX_MEMORY_SIZE = None`, Spring Boot's multipart limits of `-1`, ASP.NET Core's `[DisableRequestSizeLimit]` and `MaxRequestBodySize = null`, and PHP's `post_max_size = 0`. A few large requests can then fill the server's memory or keep it busy parsing. Limits under 100 MB, `raw` bodies, upload limits with a size, and limits read from configuration are not reported. On about 26,800 source and configuration files, it reports none.

## 0.94.0 - 2026-11-03

### Added

- `weak-password-policy` rule: warns about password policies that allow passwords shorter than 8 characters, the least NIST SP 800-63B allows, such as Django's `MinimumLengthValidator` and django-allauth's `ACCOUNT_PASSWORD_MIN_LENGTH`, Devise's `config.password_length = 6..128`, Rails' `validates :password, length: { minimum: 6 }`, ASP.NET Core Identity's `RequiredLength`, Joi, yup, zod, and Mongoose schemas, class-validator's `@MinLength` and Bean Validation's `@Size` on password fields, Laravel's `min:6`, and AWS IAM and Cognito password policies, and about `AUTH_PASSWORD_VALIDATORS = []`. Login forms' `.min(1)`, current-password fields, other fields, and Django's defaults file are not reported. On about 26,500 source files of authentication libraries and apps, it reports one: the initializer Devise generates for new apps.

## 0.93.0 - 2026-11-03

### Added

- `websocket-origin` rule: warns about WebSocket servers that accept connections from any origin, which lets any site a signed-in user visits open the socket with the user's cookies and read what it sends. It reads gorilla/websocket's `CheckOrigin` returning `true`, coder/websocket's `InsecureSkipVerify`, Spring WebSocket and STOMP `setAllowedOrigins("*")`, Jakarta `checkOrigin`, ws's `verifyClient`, Django Channels routes with cookie sessions and no origin validator, ActionCable's `disable_request_forgery_protection`, Phoenix's `check_origin: false`, and ASP.NET Core `AllowedOrigins`. Origin checks that compare the origin, Spring CORS settings, and development settings are not reported. On about 16,300 source files of WebSocket libraries and servers, it reports two: melody's default upgrader and gorilla/websocket's deprecated `Upgrade`, which both accept every origin.

## 0.92.0 - 2026-11-03

### Added

- `unsafe-html-config` rule: flags, as high risk, HTML sanitizers configured to keep scripts, event handlers, or `javascript:` links, such as DOMPurify's `ADD_TAGS: ['script']` and `ALLOW_UNKNOWN_PROTOCOLS: true`, sanitize-html's `allowedTags: false` and `allowVulnerableTags: true`, bleach and nh3 lists with `script` or `onclick`, bluemonday's `AllowUnsafe(true)`, HTMLPurifier's `HTML.Trusted`, and the OWASP Java sanitizer, Jsoup, Rails, and ammonia allow lists. Code that calls a sanitizer looks safe, and other rules treat it as sanitized. Also warns about Markdown rendered with raw HTML and no sanitizer in the file: react-markdown's `rehype-raw`, mistune's `escape=False`, Parsedown's safe mode, and league/commonmark's `html_input`. Narrow additions such as `iframe`, `FORBID_TAGS` next to an allow list, and build tools that render the site's own Markdown are not reported. On about 14,800 source files of sanitizer and Markdown libraries and the apps that use them, it reports none.

## 0.91.0 - 2026-10-31

### Added

- `host-header` rule: flags, as high risk, password reset, verification, and invite links built from the request's Host or X-Forwarded-Host header, such as `` `https://${req.headers.host}/reset?token=${token}` ``, `request.META["HTTP_HOST"]`, `$_SERVER["HTTP_HOST"]`, `request.getHeader("Host")`, `r.Host`, and `request.base_url`, near a word of an email flow. Anyone can ask for a reset in a victim's name with their own host and receive the victim's token. Also warns about Django's `ALLOWED_HOSTS = ['*']` and Rails' `config.hosts.clear`. Django's checked `get_host()` and `build_absolute_uri()`, hosts used outside email flows, and development settings are not reported. On about 117,000 files of library and application code, it reports none.

## 0.90.0 - 2026-10-31

### Added

- `public-env-secret` rule: flags, as high risk, secrets in environment variables the build copies into the JavaScript it sends to browsers, such as `NEXT_PUBLIC_STRIPE_SECRET_KEY`, `VITE_SUPABASE_SERVICE_ROLE_KEY`, `REACT_APP_CLIENT_SECRET`, or SvelteKit's `PUBLIC_JWT_SECRET`, and secrets exposed through Next.js's `env`, Vite's `define`, or webpack's `DefinePlugin` and `EnvironmentPlugin`. Public API keys and tokens, such as Firebase's API key, Stripe's publishable key, and Supabase's anonymous key, are not reported. The names are found before redaction. `credential-file` skips public variables, so this rule covers them. On about 117,000 files of library and application code, it reports none.

## 0.89.0 - 2026-10-31

### Added

- `insecure-temp-file` rule: warns about temporary file names made without creating the file, such as Python's `tempfile.mktemp()` and `os.tempnam()`, C's `tmpnam()`, `tempnam()`, and `mktemp()`, shell's `mktemp -u`, and Ruby's `Dir::Tmpname.make_tmpname`, and about writes to literal paths in `/tmp`, such as `open("/tmp/report.csv", "w")`, `fs.writeFileSync("/tmp/...")`, `os.Create("/tmp/...")`, and shell names made from `$$`. Another user on the machine can create the file, or a symbolic link with its name, first. `mkstemp()`, `NamedTemporaryFile()`, `mktemp` and `mktemp -d`, PHP's `tempnam()`, and paths built from a value are not reported. On about 117,000 files of library and application code, it reports one: libxml2's `tempnam()`, vendored by libxmljs2.

## 0.88.0 - 2026-10-31

### Added

- `mobile-security` rule: reports Android and iOS settings that weaken transport security or open WebViews. High: `handler.proceed()` in `onReceivedSslError`, `android:debuggable="true"`, and WebView file access from `file://` URLs. Warning: `usesCleartextTraffic="true"`, `cleartextTrafficPermitted="true"` on `<base-config>`, `NSAllowsArbitraryLoads`, user certificate authorities outside `<debug-overrides>`, `MIXED_CONTENT_ALWAYS_ALLOW`, and WebView remote debugging, including react-native-webview props and Expo and Capacitor settings. Settings behind a condition or debug check, as libraries put them, are not reported. On about 18,000 files of React Native, Capacitor, Cordova, and Expo packages, and the other 99,000 files of library and application code, it reports none.

## 0.87.0 - 2026-10-31

### Added

- `debug-endpoint` rule: reports diagnostic endpoints and debuggers exposed outside development. High: Spring Boot Actuator's `exposure.include` with `*`, `env`, `heapdump`, `shutdown`, or the other endpoints that show settings or memory, `show-values: ALWAYS`, and Boot 1's `management.security.enabled=false`, and the Node.js inspector on `--inspect=0.0.0.0`. Warning: `import _ "net/http/pprof"`, ASP.NET Core's `UseDeveloperExceptionPage()` and the `errorhandler` middleware without an environment check, `introspection: true` in a GraphQL server, and `phpinfo()`. Development settings, benchmarks, and introspection left to a plugin are not reported. On about 99,000 files of library and application code, it reports none.

## 0.86.0 - 2026-10-31

### Added

- `security-headers` rule: warns when a change turns off or weakens a security header, such as helmet's `contentSecurityPolicy: false`, `frameguard: false`, or `hsts: false`, `res.removeHeader("X-Frame-Options")`, Django's `SECURE_SSL_REDIRECT = False`, `SECURE_HSTS_SECONDS = 0`, and `@xframe_options_exempt`, Flask-Talisman's `content_security_policy=None`, Rails' `config.force_ssl = false`, Spring Security's `frameOptions().disable()` and `headers().disable()`, and a Content-Security-Policy whose `script-src` or `default-src` allows `'unsafe-inline'`, `'unsafe-eval'`, or `*`. Development, example, and test settings, Django's defaults file, and docstrings are not reported. On about 99,000 files of library and application code, it reports one: Directus's `'unsafe-eval'` in `scriptSrc`.

## 0.85.0 - 2026-10-31

### Added

- `weak-tls` rule: warns about TLS settings that allow SSL 3, TLS 1.0, or TLS 1.1, such as `minVersion: "TLSv1"`, `ssl.SSLContext(ssl.PROTOCOL_TLSv1)`, `MinVersion: tls.VersionTLS10`, `SSLContext.getInstance("TLSv1.1")`, `SecurityProtocolType.Tls11`, `CURL_SSLVERSION_TLSv1_0`, nginx's `ssl_protocols TLSv1 TLSv1.1`, Apache's `SSLProtocol all` without `-TLSv1`, Spring's `enabled-protocols`, AWS's `ELBSecurityPolicy-2016-08`, and CloudFront's `TLSv1_2016`, and cipher lists that add RC4, DES, NULL, export, or anonymous suites. Python compatibility tables, docstrings, and suites removed with `!` are not reported. On about 99,000 files of library and application code, it reports none.

## 0.84.0 - 2026-10-31

### Added

- `jwt-without-expiry` rule: warns about JSON Web Tokens issued without an expiry, such as `jwt.sign({ username }, secret)`, `new SignJWT(claims)` without `setExpirationTime`, `jwt.encode({"sub": id}, key)`, `jwt.NewWithClaims(method, jwt.MapClaims{...})` without `"exp"`, `Jwts.builder()` without `setExpiration`, `JWT.create()` without `withExpiresAt`, and `new JwtSecurityToken(...)` without `expires:`. A token that leaks then works for as long as the signing key does. Claims and options held in a name are not reported, since they may set the expiry elsewhere. The calls are found before redaction, which rewrites lines such as `const token = jwt.sign({`. On about 99,000 files of library and application code, it reports one: Uptime Kuma's login tokens.

## 0.83.0 - 2026-10-31

### Added

- `hardcoded-session-secret` rule: reports, as high risk, session and cookie signing keys set to text written in the code, such as `session({ secret: "..." })`, `cookieParser("...")`, Koa's `app.keys`, iron-session's `password`, Flask's `app.secret_key`, Django's `SECRET_KEY`, Rails' `secret_key_base`, Sinatra's `session_secret`, Phoenix's `secret_key_base`, and Go's `sessions.NewCookieStore([]byte("..."))`. Anyone who can read the code can make a cookie for any user, and with Flask, Django, and Rails a forged cookie can run code on the server. Keys read from the environment, template placeholders, docstrings, tests, and example apps are not reported. On about 99,000 files of library and application code, it reports one: the configuration Flask-AppBuilder ships for new apps.

### Changed

- Redaction also hides values assigned to `secret_key`, `secret_key_base`, and `session_secret`, such as Django's `SECRET_KEY = "..."`, which were shown in the review before.

## 0.82.0 - 2026-10-31

### Added

- `weak-password-hashing` rule: warns about bcrypt with a cost below 10, PBKDF2 with fewer than 100,000 iterations, and scrypt with N below 2^14, such as `bcrypt.hash(password, 8)`, `crypto.pbkdf2Sync(password, salt, 1000, 32, "sha256")`, `hashlib.pbkdf2_hmac("sha256", pw, salt, 10_000)`, `new PBEKeySpec(pw, salt, 1024, 256)`, `new Rfc2898DeriveBytes(pw, salt, 1000)`, `bcrypt.GenerateFromPassword(pw, bcrypt.MinCost)`, or `password_hash($pw, PASSWORD_BCRYPT, ['cost' => 6])`. With too little work, a leaked hash can be guessed far faster on a GPU. It reads numbers written in the call and constants assigned in the same patch, not values from configuration, and skips test files, which lower the cost on purpose. On about 99,000 files of library and application code, it reports three: encrypt-with-password's single PBKDF2 iteration, Spring Security's `AesBytesEncryptor` with 1,024 iterations, and Flyway's license encryption with 65,536.

## 0.81.0 - 2026-10-31

### Added

- `command-injection` rule: reports, as high risk, commands run with a value from the request in the program or in the text a shell parses, such as ``exec(`ping ${req.query.host}`)``, `os.system("ping " + request.args["host"])`, `subprocess.check_output(f"dig {host}", shell=True)`, Ruby's `` `whois #{params[:domain]}` ``, PHP's `shell_exec('ping ' . $_GET['host'])`, `Runtime.getRuntime().exec(...)`, Go's `exec.Command("sh", "-c", ...)`, and `Process.Start("cmd.exe", "/c ..." + Request.Query["host"])`. `risky-api` warns about every call that starts a shell; this rule reports the ones a request value reaches. A fixed program with the request value as a separate argument and no shell, values quoted with `shlex.quote`, `escapeshellarg`, or `Shellwords.escape`, and values turned into numbers are not reported. On about 99,000 files of library and application code, it reports none.

## 0.80.0 - 2026-10-31

### Added

- `unsafe-reflection` rule: reports, as high risk, modules, classes, and methods loaded or called by a name that comes from the request, such as `require(req.query.name)`, `res[req.query.output](result)`, `importlib.import_module(request.GET["module"])`, `getattr(handlers, action)`, Rails' `params[:type].constantize` and `send(params[:method])`, `Class.forName(request.getParameter("type"))`, `Type.GetType(Request.Query["type"])`, PHP's `call_user_func($_GET['callback'])` and `new $class()`, and Go's `MethodByName(r.FormValue("action"))`. The request then chooses the code that runs. It follows names assigned from the request, and skips names checked against an allowlist, looked up in a table of fixed functions such as `handlers[name]`, or limited by a fixed prefix such as `f"on_{name}"`. On about 99,000 files of library and application code, it reports four: mongodb-rest, next-auth, NodeBB, and Rails' actionable exceptions.

## 0.79.0 - 2026-10-31

### Added

- `electron-security` rule: reports, as high risk, Electron windows that give web content Node.js or turn off its protections: `nodeIntegration: true`, `contextIsolation: false`, `webSecurity: false`, `appendSwitch("ignore-certificate-errors")` or `"disable-web-security"`, a `certificate-error` handler or `setCertificateVerifyProc` that accepts every certificate, and `<webview nodeintegration>` or `disablewebsecurity`. With them, a script injected into the page through XSS or a loaded URL can run commands on the user's computer. `sandbox: false`, `allowRunningInsecureContent: true`, `experimentalFeatures: true`, `enableRemoteModule: true`, and the `no-sandbox` switch are reported as warnings. Settings are read as properties or quoted keys, not in text that mentions them, and only in files that show Electron. On about 40 npm packages that open Electron windows, it reports the helpers known for these settings, such as electron-prompt, electron-about-window, and electron-dialogs, and electron-vite's templates; on about 98,000 files of other code, it reports none.

## 0.78.0 - 2026-10-31

### Added

- `regex-injection` rule: warns when a regular expression is compiled from a request value without escaping it, as in `new RegExp(req.query.q)`, `re.compile(request.args["q"])`, `Regexp.new(params[:q])`, `Pattern.compile(request.getParameter("q"))`, `Regex.IsMatch(name, Request.Query["q"])`, `preg_match('/' . $_GET['q'] . '/', ...)`, a Django `title__iregex=q` lookup, or a MongoDB `{ $regex: req.query.name }` filter. A request can then send a pattern such as `(a+)+$` that takes exponential time to fail (ReDoS), or `.*` that matches every record. It follows names assigned or destructured from the request, and skips values escaped with `escapeRegExp`, `re.escape`, `Regexp.escape`, `Pattern.quote`, `Regex.Escape`, or `preg_quote`. On about 98,000 files of library and application code, it reports none.

## 0.77.0 - 2026-10-31

### Added

- `zip-slip` rule: warns when the entries of a zip or tar archive are written to a path built from the entry's own name, such as `path.join(dest, entry.path)`, `filepath.Join(dest, f.Name)`, `os.path.join(dest, member.name)`, `new File(dir, entry.getName())`, or `Path.Combine(dest, entry.FullName)`, without a check that the path stays in the destination, so an entry named `../../etc/cron.d/job` is written outside it. It reads JavaScript, TypeScript, Python, Go, Java, Kotlin, C#, and Ruby, follows names assigned from an entry, and also reports Python `tarfile` extraction without a `filter`. Paths checked nearby with `startsWith`, `HasPrefix`, `getCanonicalPath`, `path.relative`, or a helper such as `sanitizeExtractPath`, and names reduced with `basename`, are not reported. On versions of adm-zip, unzipper, zt-zip, zip4j, plexus-archiver, and codeclysm/extract with a known Zip Slip vulnerability, it reports the extraction code, and on the fixed versions it does not, except zt-zip's `Zips` builder, which still joins entry names without a check; on about 95,000 files of other library and application code, it reports one file.

## 0.76.0 - 2026-10-31

### Changed

- `risky-api` no longer reports comment lines, such as a commented-out `os.system(...)` or a JSDoc example that calls `exec()`, text inside Python's triple-quoted strings, such as a docstring that mentions ``eval()``, or lines over 1,000 characters, which hold minified or bundled code such as jQuery or a built admin panel.
- On about 95,000 files of library and application code, the rule now reports 222 files instead of 289, before leaving out the default vendored paths added in 0.74.0.

## 0.75.0 - 2026-10-31

### Changed

- `blanket-suppression` no longer reports Python markers on lines where they can only turn off one check: a bare `# noqa` or `# type: ignore` on an import line, which keeps a re-export (F401), an import below code (E402), or a module without type stubs, and a bare `# noqa` after text in a comment or on the line that closes a long triple-quoted string, which can only cover the line's length (E501). `# flake8: noqa`, a `# type: ignore` on a line of its own, and a `# noqa` on the line that opens a string are still reported.
- On about 95,000 files of library and application code, the rule now reports 602 files instead of 786.

## 0.74.1 - 2026-10-31

### Fixed

- Findings below a line that ends in a key such as `token:` or `password =`, with the value on the next line, are reported on the right line. Redaction allowed a line break after the separator, so it joined the next line to that one, and every finding further down the file was reported one line too early, including line comments and annotations. About 0.45% of files in a corpus of library code had such a line, among them Django's `contrib/auth/forms.py` and httpx's client.

## 0.74.0 - 2026-10-31

### Changed

- With `ignoreGenerated`, the default, files under `vendor/`, `vendors/`, `third_party/`, `3rdparty/`, `node_modules/`, `bower_components/`, or `dist/`, at any depth, and minified `.min.js` and `.min.css` files, are left out of the noise rules like files marked `linguist-vendored`. GitHub's Linguist treats these paths as vendored and collapses them in diffs; they hold copies of dependencies and build output, whose source is reviewed where it is written. `-linguist-vendored` in `.gitattributes` brings a path back into the review, as it does on GitHub. Secret, hidden Unicode, credential file, workflow, and configuration checks still read these files.
- The summary counts these files, and the ones `.gitattributes` marks, as "generated or vendored". It said "marked generated or vendored in .gitattributes" before.
- On about 95,000 files of library and application code, about 300 of 2,030 findings were in these paths, most of them from `risky-api`, `destructive-migration` in compiled migrations, and `mass-assignment` in bundles.

## 0.73.0 - 2026-10-31

### Changed

- `timing-unsafe-comparison` no longer reports the same field of two stored objects, or of two versions of one, such as `existingActiveGift.token !== gift.token`, `a.refreshToken === b.refreshToken`, or Ghost's `this.previous('secret') !== this.get('secret')`, unless a side reads the request. One function applied to two values, as in `_hmac(key, a) != _hmac(key, b)`, is still reported.
- It also skips `JSON.stringify(...)` on both sides, Babel's and TypeScript's re-export helpers (`exports[key] === _token[key]`), React Compiler's memo cache (`$[8] !== token`), and mocks and test values such as `mockAccessTokenExpiredError`.
- PHP's `->` is read as a member access, so `$token->getLine()` is about a token rather than its value.
- On about 95,000 files of library and application code, the rule now reports 37 files instead of 57. Those left include Ghost's unsubscribe and member HMAC checks, next-auth's CSRF check, Werkzeug's debugger PIN, and Tomcat's AJP secret.

## 0.72.0 - 2026-10-31

### Changed

- `nosql-injection` no longer reports calls on a service or repository, such as `service.updateMany(req.body.keys, req.body.data)` in Directus, `getService("user").exists(...)` in Strapi, or `app.service("users").find(...)` in Feathers, since these layers take keys or their own query format and validate it. A Mongoose model named `Service` is still read.
- `nosql-injection` no longer reports filters wrapped in `where`, as in `User.findOne({ where: { email: req.body.email } })`, which is how Sequelize, TypeORM, and Prisma query, and they do not read `$ne` from a plain object.
- On about 95,000 files of library and application code, the rule now reports no file instead of 23, all of them Directus and Strapi controllers.

## 0.71.0 - 2026-10-30

### Changed

- `secret-in-diff` no longer reports private keys under `test/`, `tests/`, `testdata/`, `fixtures/`, `test-fixtures/`, `__tests__/`, `__mocks__/`, `spec/`, `examples/`, `samples/`, `demos/`, `docs/`, or `testcerts/`, in test files, or in documentation, because tests and examples that show TLS or signing generate a throwaway key. GitHub tokens, OpenAI-style keys, and AWS access key IDs are still reported in every file. On about 95,000 files of library and application code, the rule now reports 2 files instead of 102: the key Netty embeds in its source, and a test module outside a test directory.

### Fixed

- On a private key header's line, the key material must follow the header. A minified bundle that checks whether a string starts with the header, such as auth0-spa-js, was reported as a key because of a long name further on the line.
- A whole key in one string, such as the `private_key` of a service account's JSON with its END line on the same line, is now reported. The material was looked for after the last `-----` of the line, which is past the END line.

## 0.70.0 - 2026-10-30

### Changed

- The SARIF report ranks security alerts. Rules about secrets, the supply chain, infrastructure, and code carry the `security` tag and a `security-severity`, 8.0 when they reported a high-risk finding and 5.0 for a warning, so code scanning shows their alerts as High or Medium and branch protection can block merging on them. Rules about tests and the size of the review carry a `problem.severity` instead. Each rule that reported a finding has a `defaultConfiguration.level`.
- A finding on several lines lists its other lines as `relatedLocations` of the same alert, instead of pointing only to the first line.
- Each rule in the SARIF report has a `fullDescription` and `help`, in text and Markdown, that links to its section in `docs/configuration.md`, which code scanning shows on each alert.
- The report was checked against the SARIF 2.1.0 schema.

## 0.69.0 - 2026-10-30

### Added

- `admin-route-auth` rule: warns about routes under `/admin`, `/internal`, `/backoffice`, `/staff`, or `/manage` registered with no authentication or role check, such as `router.delete("/admin/users/:id", deleteUser)` or a Flask `@app.route("/admin/...")` without `@login_required`. It reads Express, Koa, Fastify, Hono, Flask, Quart, Go routers, and Laravel, and counts middleware, decorators, groups, file-wide hooks such as `router.use(authenticate)` or `before_request`, and checks at the start of the handler. In a changed file, an unguarded route only counts when another route in the patch is guarded, since protection may sit in another file. On eight applications with admin APIs, such as Medusa, Directus, Ghost, NodeBB, Strapi's admin, and Verdaccio, and on about 83,000 files of library code, it reports none.

## 0.68.0 - 2026-10-30

### Added

- `plaintext-password` rule: reports, as high risk, a stored password field compared directly with the password a user typed, such as `user.password === req.body.password`, `row["password"] != password`, `$user["password"] == $_POST["password"]`, or `user.getPassword().equals(password)`, which means passwords are stored in plain text. It reads JavaScript, TypeScript, Python, Ruby, Go, Java, Kotlin, C#, and PHP. Lines that hash or verify, hashed and confirmation fields, form fields compared with each other, presence checks, and equals methods are not reported. On about 83,000 files of library code, it reports one: mongodb-rest, which checks logins against passwords kept in plain text.

## 0.67.0 - 2026-10-30

### Added

- `static-iv` rule: warns about encryption with an IV or nonce that is the same every time, such as `createCipheriv("aes-256-cbc", key, Buffer.alloc(16))`, `new IvParameterSpec("1234567890123456".getBytes())`, `modes.CBC(b"\x00" * 16)`, or a Go nonce from `make([]byte, 12)` passed to `gcm.Seal` without `io.ReadFull(rand.Reader, ...)`. It reads Node.js crypto, WebCrypto, pyca/cryptography, PyCryptodome, Java, Go, .NET, PHP OpenSSL and libsodium, and Ruby OpenSSL, and follows names assigned a fixed value unless they are filled with random bytes. On 22 encryption wrappers, such as cryptr, simple-encryptor, iron, django-cryptography, and spring-security-crypto, all of which make random IVs, and on about 81,000 files of other library code, it reports none.

## 0.66.0 - 2026-10-30

### Added

- `log-injection` rule: warns about request values from query strings, bodies, forms, and cookies written into the text of a log or console line, where a line break can add fake entries, such as ``logger.info(`Failed login for ${req.body.username}`)``, `logging.info("Search: %s", request.args.get("q"))`, or `log.trace("Authenticating username '" + username + "'")` after `username = request.getParameter("j_username")`. It reads the log calls `secret-logging` reads and follows names assigned a request value. Structured fields, whole request objects, values cleaned of line breaks or quoted (`%r`, `!r`, `%q`, `JSON.stringify`), URLs, headers, route parameters, and names inside string text are not reported. On about 81,000 files of library code, it reports four, such as Tomcat's form login and Spring's locale interceptor, which log the submitted username and locale.

## 0.65.0 - 2026-10-30

### Added

- `reflected-xss` rule: warns about request values written straight into an HTML response, such as ``res.send(`<h1>Hello ${req.query.name}</h1>`)``, `return f"<h1>Hello {name}</h1>"` in a Flask route after `name = request.args.get("name")`, `echo $_GET["q"]`, `fmt.Fprintf(w, ..., r.URL.Query().Get("q"))`, or `response.getWriter().println(request.getParameter("q"))`. It reads Express, Flask, Django, PHP, Go's net/http, servlets and JSP, and ASP.NET, and follows names assigned a request value or text built from one. Escaped values, rendered templates, JSON and plain-text responses, returned dicts, and Python returns outside a route are not reported. On about 78,000 files of library code, it reports one: Eve's JSONP response, which writes the callback name from the query string into the body without checking it.

## 0.64.0 - 2026-10-30

### Added

- `upload-filename` rule: warns about uploads saved or placed in a path under the file name the client sent, which can hold `../`, replace another file, or end in `.php` or `.html`, such as `f.save(os.path.join(UPLOADS, f.filename))`, multer's `cb(null, file.originalname)`, `move_uploaded_file($tmp, "uploads/" . $_FILES["f"]["name"])`, or `file.transferTo(new File(dir, file.getOriginalFilename()))`. It reads Flask, multer, express-fileupload, PHP, Laravel, Spring, the Servlet API, Go, ASP.NET Core, and Rails, and follows names assigned from the client's name. Names reduced with `secure_filename`, `basename`, `FilenameUtils.getName`, `filepath.Base`, `Path.GetFileName`, or by taking what follows the last slash, and names the server makes, are not reported. On 20 upload libraries, such as multer, formidable, busboy, Uppy Companion, Strapi's upload plugin, Flask-Reuploaded, Flask-Admin, django-filer, and gin, and on about 75,000 files of other library code, it reports none.

## 0.63.0 - 2026-10-30

### Added

- `ldap-xpath-injection` rule: warns about LDAP filters and XPath expressions built by inserting values into their text, such as `"(uid=" + username + ")"`, `f"//user[name='{name}']"`, or `fmt.Sprintf("(uid=%s)", user)`, when the text reaches an LDAP search or XPath query on the same line or through a variable within 20 lines. It reads JNDI, Spring LDAP, UnboundID, python-ldap, ldap3, PHP's LDAP functions, ldapjs, .NET's DirectorySearcher, and go-ldap, and XPath in Java, lxml, Nokogiri, REXML, PHP's DOMXPath, the `xpath` package, .NET, and the browser. Escaped values, JNDI filter arguments such as `{0}`, bound XPath variables, CSS selectors, and operators inside string text are not reported. On about 75,000 files of library code, it reports none.

## 0.62.0 - 2026-10-30

### Added

- `prototype-pollution` rule: warns about recursive merge, extend, and clone functions added in JavaScript or TypeScript that write into their target by key and go down into `target[key]` without checking for `constructor` or `prototype`, including jQuery-style functions that take their target from `arguments`, and about assignments such as `config[section][key] = value` where a key comes from the request. Skipping only `__proto__` does not count as a check for merges, since `{"constructor": {"prototype": ...}}` reaches the same place. Merges that write into a new object or a copy are not reported. On 26 packages at versions with prototype pollution advisories, it reports 11, such as deep-extend 0.5.0, extend 3.0.1, jQuery 3.3.1, assign-deep 0.4.7, merge-deep 3.0.1, and node.extend 1.1.6; on about 75,000 files of current library code, it reports three files, the unguarded recursive copies in fast-xml-parser and Apostrophe.

## 0.61.0 - 2026-10-30

### Added

- `template-injection` rule: reports, as high risk, templates compiled from text that comes from the request, directly or through a name assigned from it up to 30 lines before, such as `render_template_string("<h1>Hello " + name + "</h1>")` after `name = request.args.get("name")`, `ejs.render(req.body.template)`, or `render inline: params[:template]`. It reads Flask, Jinja, Django, Mako, EJS, Handlebars, Pug, Nunjucks, Lodash, doT, ERB, Haml, Slim, Twig, Blade, Smarty, Velocity, FreeMarker, and Go templates, and only the argument that holds the template text, so request values passed as template variables are not reported. On about 73,000 files of library code, it reports none.

## 0.60.0 - 2026-10-30

### Added

- `nosql-injection` rule: warns about request bodies and query strings used as MongoDB filters, or as values in them, without a cast to text or `$eq`, such as `User.findOne({ email: req.body.email, password: req.body.password })`, where `{"$ne": null}` matches any password, and about `$where` expressions built from text. It reads Mongoose and the MongoDB drivers for Node.js, PyMongo and Motor, and the MongoDB PHP library, and follows names destructured from the request and objects taken from it a few lines before the query. Route parameters, Flask's `request.args`, casts, `$eq`, and values passed through a function such as a validator are not reported; `JSON.parse` and `json.loads` still count. On 24 packages built on MongoDB, such as Parse Server, Apostrophe, mongo-express, Feathers, Eve, Beanie, and MongoEngine, and on the 53,000 files of other library code, it reports none.

## 0.59.0 - 2026-10-30

### Added

- `postmessage-origin` rule: warns about `postMessage` calls to another window with `*` as the target origin, and `window` message listeners whose handler never checks `event.origin` or `event.source`, in JavaScript, TypeScript, Vue, Svelte, and HTML. Handlers passed by name are read where the patch defines them, and checks through a helper such as `sanitize(e, origin)` count. Workers, ports, WebSockets, and a window posting to itself are not reported. On 27 browser packages that use cross-window messages, such as Keycloak, MSAL, auth0-spa-js, oidc-client-ts, Stripe, PayPal, Braintree, Teams, penpal, post-robot, and iframe-resizer, it reports two: frame-messenger, which posts to iframes with `*`, and Postmate, whose reply handler does not check the sender. On the 45,000 files of other library code, it reports none.

## 0.58.0 - 2026-10-30

### Added

- `timing-unsafe-comparison` rule: warns about signatures, HMACs, tokens, and API keys compared with `==`, `===`, `equals`, `bytes.Equal`, or `strcmp`, which stop at the first difference and let an attacker find the expected value by timing the check, in JavaScript, TypeScript, Python, Ruby, Go, Java, Kotlin, C#, and PHP. Constant-time comparisons, checks for a missing token or its length or type, fixed values and enum members, lexer, page, and cancellation tokens, OpenID nonces, `equals` methods, and lexer and parser files are not reported. The comparisons are found before redaction. On about 45,000 files of library code, it reports 23 files, about half of them real, such as Tomcat's AJP secret check, Spring Security's remember-me and digest checks, the Werkzeug debugger's PIN check, next-auth's CSRF check, and pysaml2's cookie signatures.

## 0.57.0 - 2026-10-30

### Added

- `unescaped-html` rule: warns about template output and calls that write a value into HTML without escaping it, such as Vue's `v-html`, Svelte's `{@html}`, Angular's `bypassSecurityTrustHtml`, Jinja and Django's `|safe` and `{% autoescape off %}`, Twig's `|raw`, Blade's `{!! !!}`, Handlebars' `{{{ }}}`, EJS's `<%-`, ERB's `<%==`, Haml, Slim, and Pug's unescaped output, Thymeleaf's `th:utext`, JSP's `escapeXml="false"`, and Python's `mark_safe` and `Markup`. Text written in the template, values already escaped such as `| tojson | safe`, Django's `help_text|safe`, layouts such as `{{{body}}}`, includes, and lines marked `# nosec` are not reported. On about 43,000 files of library code, it reports 46 files, almost all in Django, Django REST framework, and Flask-AppBuilder, where these calls are how the frameworks build their own HTML.

## 0.56.0 - 2026-10-30

### Added

- `url-credentials` rule: reports, as high risk, URLs with a password in them, such as database, Redis, MongoDB, AMQP, or Git connection strings, in code, Docker Compose files, Helm values, Spring properties, and other text files. Template syntax such as `${DB_PASSWORD}` or `{{ .Values.password }}`, placeholders, local development defaults such as `postgres:postgres`, documentation pairs such as `scott:tiger`, very short passwords, `localhost`, and example hosts are not reported. Environment and package manager files stay with `credential-file`. On about 43,000 files of library code, it reports none.

### Changed

- Redaction replaces the password of each reported URL, so a review shows `postgres://app:[REDACTED]@db.acme.io/app`.

## 0.55.0 - 2026-10-29

### Added

- `secret-logging` rule: warns about log and console calls that write a value named like a password, token, API key, or other secret, such as `logger.info(user.password)`, `` console.log(`Bearer ${token}`) ``, or `log.debug(f"token={token}")`, in JavaScript, TypeScript, Python, Ruby, Go, Java, Kotlin, C#, and PHP. Text inside quotes and names that describe a secret, such as `passwordLength` or `password.length`, are not reported. The values are found before redaction, which would otherwise hide them. On about 43,000 files of library code, it reports 15 files, such as Authlib's debug logs of issued OAuth tokens and Tomcat's command-line tool that prints a credential.

## 0.54.0 - 2026-10-29

### Added

- `extends` in `.prism-review.yml` reads another configuration first and lays this one over it, so an organization can keep one set of rules for many repositories. It takes a file in the same repository, read from the pull request's base commit, or `owner/repo/path@ref` in another repository, read with the action's token. Mappings merge key by key, and lists and values replace the extended ones; files can extend each other up to five deep. A file that cannot be read fails the run instead of falling back to the defaults.
- `config-change` reports pull requests that change a file the configuration extends in the same repository, as it does for the configuration itself.
- The CLI follows `extends` too, reading other repositories through the GitHub API with `GITHUB_TOKEN` or `GH_TOKEN` when one is set.

## 0.53.0 - 2026-10-29

### Added

- `insecure-web-config` warns about cookies with SameSite set to None, which other websites send with their requests, as cross-site request forgery needs: `sameSite: "none"` or `false` in Express and cookie libraries, Django's `SESSION_COOKIE_SAMESITE = "None"` and `CSRF_COOKIE_SAMESITE = "None"`, Rails' `same_site: :none` and `cookies_same_site_protection = :none`, ASP.NET Core's `SameSiteMode.None`, Spring's `sameSite("None")` and `server.servlet.session.cookie.same-site=none`, and PHP's `'samesite' => 'None'` and `session.cookie_samesite`.

### Fixed

- `insecure-web-config` no longer reports Flask's `app.run(debug=True)` in example, demo, sample, development, and test paths, as it already did not for Django's `DEBUG = True`. On Flask-AppBuilder, it reported 15 example apps.

## 0.52.0 - 2026-10-29

### Added

- `redos` rule: warns about regular expressions with a repeated group that can match the same text in many ways, such as `(\w+\s?)*`, `([a-z]+\.?)+`, or `(.*,)+`, which take exponential time on a crafted input (ReDoS). It reads regular expression literals and the regex calls of JavaScript, TypeScript, Python, Ruby, Java, Kotlin, Scala, C#, and PHP, and leaves out Go and Rust, whose engines match in linear time. A group whose repetitions start with a required part the repeated part cannot match, as in `(\d+,)*` or `([01]_*)+`, is not reported. On 24 old npm packages with ReDoS advisories, it finds brace-expansion's CVE-2017-18077, marked 0.3.6's paragraph pattern, and highlight.js 10.4.0's GAMS grammar, and on the corpora of about 40,000 files of npm, PyPI, RubyGems, Go, and Java code it reports nothing.

## 0.51.0 - 2026-10-29

### Added

- `mass-assignment` rule: warns about code that lets a request set every field of a model, such as a role or an owner. It reads Rails' `permit!` and `params.to_unsafe_h`, Django's and Django REST framework's `fields = "__all__"` in forms and serializers, Laravel's empty `$guarded` and `Model::unguard()`, models created or updated from the whole request body in Express (`User.create(req.body)`, `create({ data: req.body })`, `Object.assign(user, req.body)`) and Python (`User(**request.json)`, `create(**request.POST)`), and ASP.NET's `TryUpdateModel` without a list of properties. On the three corpora, about 39,000 files of npm, PyPI, RubyGems, Go, and Java code, plus Django REST framework, django-filter, django-allauth, Devise, ActiveAdmin, Administrate, and Mongoose, it reports only the framework code that does what the rule describes, such as Django's admin forms with `fields = "__all__"`.

## 0.50.0 - 2026-10-29

### Fixed

False positives found by running every rule over about 18,600 files from 20 popular Go modules and 18 Java libraries, such as gin, gRPC, pgx, golang-jwt, Spring, Hibernate, Tomcat, Netty, and Liquibase:

- `secret-in-diff` reports a private key header only when base64 key material follows it, on the same line or within the next six lines, so the header constants TLS libraries such as Netty and Tomcat write keys with are not reported. AWS's documented example key ID, `AKIAIOSFODNN7EXAMPLE`, is not reported either.
- `sql-injection` reads concatenation the way it reads interpolation: SQL joined only with constants, such as `TABLE_NAME`, or calls whose names start with `quote` or `escape`, such as Liquibase's `escapeTableName(...)`, is not reported.
- `risky-api` does not report Ruby's `system`, `exec`, and `spawn` given the command and its arguments as separate strings, which run without a shell.
- `disabled-security-check` skips the lines that define a switch, such as golang-jwt's `func (p *Parser) ParseUnverified(` and HttpClient's `public class NoopHostnameVerifier`.
- `weak-crypto` no longer reads Java's `"RSA/ECB/..."` transformations as ECB mode.
- `insecure-web-config` reports `setSecure(false)` only on a variable named like a cookie, so Tomcat's `request.setSecure(false)` is not reported.
- `lookalike-dependency` does not report a name that differs from a popular one by a digit, such as `rxjava2` and `rxjava3`, which is usually another major version.

On that corpus, `secret-in-diff` reports 33 files instead of 39, `sql-injection` 14 instead of 19, `risky-api` 9 instead of 13, `weak-crypto` 1 instead of 2, and `insecure-web-config` and `lookalike-dependency` none. On the earlier corpus of npm, PyPI, and RubyGems packages, `secret-in-diff` reports one file less, and the other rules are unchanged.

### Changed

- The README's pre-commit and GitLab CI examples pin this release, and a test keeps them on the version in `package.json`.

## 0.49.0 - 2026-10-29

### Added

- `--format text` prints a compact review for a terminal: the risk level and summary, then one entry per finding, most severe first, with its severity, `path:line`, title, rule, and message. It is the default when the output is a terminal, and is colored unless `NO_COLOR` is set; `FORCE_COLOR=1` colors it in a pipe. Control, invisible, and bidirectional characters in file names and finding text are printed as escapes, so a pull request cannot send escape sequences to the terminal.

### Changed

- The pre-commit hook prints text instead of Markdown. Piped or redirected output stays Markdown unless `--format` says otherwise.

## 0.48.0 - 2026-10-29

### Fixed

False positives that remained on the corpus of about 16,000 files from 39 popular packages:

- The default `rules.missingTests.testGlobs` include the `test/`, `tests/`, and `spec/` directories and Django's `tests.py`, so Mocha's `test/*.js`, pytest helpers, and RSpec support files count as tests. Rules that skip test files, such as `risky-api` and `destructive-migration`, now skip them, and `skipped-tests` and `missing-tests` count them as tests. `risky-api` reports 95 files instead of 116.
- `destructive-migration` reads code files only when they are named the way migration tools name them, starting with a number or timestamp, or in Alembic's `versions/` directory, so migration framework code such as Django's `autodetector.py` is not read as a migration. It also skips class and method definitions, `raise` lines, and Ruby symbols such as `:remove_column`. It reports 1 file instead of 18: Django's own `contenttypes` migration, which does remove a field.
- `sql-injection` no longer reads `%`, `+`, or `.format` inside a string as building it, so a placeholder template such as `"%(field)s = VALUES(%(field)s)"` is not reported, and skips template literals, Ruby strings, and Python `%` whose every inserted value goes through the database's quoting, such as `quote_name(...)` or `this.quoteTable(...)`. It reports 11 files instead of 15.

### Changed

- With the wider test globs, `skipped-tests` checks more test files. On the corpus it reports 25 more files, all Django `tests.py` files with `skipIf` or `skipUnless` markers, which the rule reports by design.

## 0.47.0 - 2026-10-29

### Added

- `prism-review analyze --staged` reviews the changes staged for the next commit, and `--base <ref>` reviews a branch since it left `<ref>`, such as `origin/main`. Both run `git diff` without colors or external diff tools, and pass when there is nothing to review.
- `--fail-on never|warning|high` sets the CLI's exit status, taking precedence over `check.failOn`.
- `.pre-commit-hooks.yaml`, so the [pre-commit](https://pre-commit.com) framework can run Prism Review on staged changes and block commits with high-risk findings, or on a branch before each push.
- A GitLab CI job in `examples/gitlab/.gitlab-ci.yml` that reviews merge requests against their target branch, and README sections on pre-commit, Git hooks, and GitLab CI.

## 0.46.0 - 2026-10-29

### Added

- `hardcoded-jwt-secret` rule: warns about JSON Web Tokens signed or verified with a key written in the code, such as `jwt.sign(payload, "change-me")`, which `secret-in-diff` misses since the key has no known format. It reads jsonwebtoken, PyJWT, ruby-jwt, firebase/php-jwt, java-jwt, jjwt, golang-jwt, and .NET's `SymmetricSecurityKey`, and skips keys from variables or the environment, interpolated strings, and public keys. The keys are found before redaction, which rewrites lines such as `const token = jwt.sign(...)` because of the variable's name. On about 800 files from JWT libraries, such as jsonwebtoken, jose, PyJWT, Authlib, ruby-jwt, and devise-jwt, it reports nothing after skipping Python doctest examples.

## 0.45.0 - 2026-10-29

### Added

- `xml-external-entities` rule: warns about XML parser settings that turn on DTDs or external entities, which let a document read local files or reach internal hosts (XXE). It reads lxml and Python's SAX parser, Java's DocumentBuilderFactory, SAXParserFactory, XMLInputFactory, and TransformerFactory, PHP's libxml, .NET's XmlReaderSettings and XmlDocument, libxmljs, Nokogiri, and libxml-ruby. On about 1,500 files from XML and SAML libraries, such as defusedxml, zeep, python3-saml, ruby-saml, Nokogiri, and xml2js, it reports only defusedxml's own example of the unsafe PHP flag.

## 0.44.0 - 2026-10-29

### Added

- `prism-review init` sets up a repository: it adds `.github/workflows/prism-review.yml`, pinned to the commit of the current release as the `unpinned-action` rule recommends, and a `.prism-review.yml` with the main options. It leaves existing files unchanged unless given `--force`, and `--ref v0` uses a tag instead of the pinned commit.
- `prism-review --version` prints the version.
- The CLI is ready for npm as `@gabrielolvv/prism-review`, so `npx @gabrielolvv/prism-review init` and `analyze` work without a clone. The package holds only the bundled CLI, which supports Node.js 22 and later. The Release workflow can publish each version with npm trusted publishing and provenance, once `docs/releasing.md`'s setup is done.

### Changed

- The workflows in the README and `examples/basic` grant `pull-requests: write` to the review job instead of the whole workflow, so Prism Review's own `workflow-risk` rule no longer warns about them.
- The bundles target Node.js 22, and the CLI bundle starts with `#!/usr/bin/env node` so npm can run it.

### Fixed

- The dependency changes table and the dependency rules read `package.json` entries only inside `dependencies`, `devDependencies`, `peerDependencies`, `optionalDependencies`, `overrides`, and `resolutions`, as far as the diff shows the enclosing object. `repository.url`, `homepage`, `bugs`, `engines`, and settings such as `bundlesize[].threshold` were listed as dependencies. Prism Review's own review of this release found it.

## 0.43.1 - 2026-10-29

### Added

- The README shows the comment Prism Review posts, made from the new `fixtures/diffs/showcase.diff`, with a test that keeps the two in sync, and compares Prism Review with CodeQL, Semgrep, and Danger.
- `CONTRIBUTING.md` describes how to report a false positive, set up the project, add a rule, and check it against real code.
- Issue forms for false positives and missed findings, and for new rules, with a link to private vulnerability reporting. They replace two templates for work that has shipped.

## 0.43.0 - 2026-10-29

### Fixed

False positives found by running every rule over about 16,000 files from 39 popular npm, PyPI, and RubyGems packages, such as Django, Express, Rails, requests, and Ansible:

- `weak-crypto` skips minified bundles (`*.min.js`) and lines over 500 characters, where a random call and a word such as `token` meet by chance.
- `untrusted-input` reads `params[...]` as request input in Ruby files only, so an Ansible module's `module.params[...]` is not reported, and no longer reads a Python variable named `redirect_to` as Rails' `redirect_to`.
- `file-permissions` no longer reports `old = os.umask(0)`, which reads the current umask to restore it.
- `insecure-web-config` treats Django settings under `examples/`, `samples/`, and `demos/` as development settings.
- `hidden-unicode` only checks translation catalogs (`.po`, `.xliff`, `.strings`, and similar) for tag characters, since right-to-left and Khmer translations use direction marks and zero width spaces on purpose.
- `destructive-migration` counts Django's `RemoveField`, `DeleteModel`, `RenameField`, and `RenameModel` only as calls, not in imports, `isinstance` checks, or docstrings.
- `sql-injection` counts an ActiveRecord fragment only when the interpolated string is the first argument, so the log name in `select_all(sql, "#{name} Load")` is not reported.
- `disabled-security-check` skips import lines, such as `from ssl import CERT_NONE`.
- `package.json`'s `publishConfig.tag` and `publishConfig.registry` are no longer read as dependencies.
- `lookalike-dependency` knows the npm packages `cookies` and `mquery`, which were reported as lookalikes of `cookie` and `query`.

### Added

- `scripts/scan-corpus.mjs` runs every rule over a directory of real code and counts the files each rule reports, to find false positives before a release.
- `docs/configuration.md` opens with an index of every rule by area. The table of areas, which missed several rules, is now complete, and a test keeps both in sync with the rules.

## 0.42.0 - 2026-10-29

### Added

- `untrusted-input` rule. It warns about request values passed straight to a redirect (open redirect), an outgoing request (server-side request forgery), or a file path (path traversal), on the same line, in Express, Koa, Flask, Django, PHP, Go, Rails, and ASP.NET Core. Targets that start with a fixed path or host, and lines that reduce or check the value, are not reported. `rules.untrustedInput.enabled` turns it off.

## 0.41.0 - 2026-10-29

### Added

- `weak-crypto` rule. It warns about secrets hashed with MD5 or SHA-1, DES, 3DES, RC4, RC2, and Blowfish ciphers, ECB mode, including Java's `Cipher.getInstance("AES")`, and tokens, passwords, salts, or one-time codes made with `Math.random()`, Python's `random`, or PHP's `rand()`. Hashes and random numbers are only reported on lines that name a secret, so checksums and jitter are not. `rules.weakCrypto.enabled` turns it off.

## 0.40.0 - 2026-10-29

### Added

- `insecure-web-config` rule. It reports CORS that allows every origin, or reflects the request's origin, together with credentials, in Express, raw headers, Django, Flask-CORS, Spring, and ASP.NET Core, as a high-risk finding, and warns about cookies with HttpOnly or Secure turned off and about debug modes in production: Flask `app.run(debug=True)`, Django `DEBUG = True` outside development settings, and Rails `consider_all_requests_local` in production. `rules.insecureWebConfig.enabled` turns it off.

## 0.39.1 - 2026-10-29

### Documentation

- The README describes what the review covers today, including the optional AI summary, shows CI, release, and license badges, and pins its example to a current release.
- `SECURITY.md` says how to report a vulnerability privately and what counts as one, for the Marketplace listing and the repository's Security tab.
- `docs/releasing.md` lists what to set up before the first Marketplace listing, such as the repository description, topics, and private vulnerability reporting, and how to publish each release there.

## 0.39.0 - 2026-10-29

### Added

- `file-permissions` rule. It warns about `chmod` modes and calls that make files writable by every user, such as `777`, `o+w`, `COPY --chmod=777`, or `os.chmod(path, 0o666)`, about the setuid bit, and about a `umask` that leaves new files writable by every user. `chmod 1777` for shared temporary directories and setgid directories are not reported. `rules.filePermissions.enabled` turns it off.

## 0.38.0 - 2026-10-29

### Added

- `kubernetes-rbac` rule. It reports RBAC that binds `cluster-admin`, grants a role to `system:anonymous`, `system:unauthenticated`, or `system:authenticated`, or allows every verb on every resource, as high-risk findings, and warns about other wildcard verbs or resources and the `escalate`, `bind`, and `impersonate` verbs. `rules.kubernetesRbac.enabled` turns it off.

## 0.37.0 - 2026-10-29

### Changed

- `sensitive-files` reports files that only a built-in word in their path marks sensitive, such as `src/billing/charge.ts` or `src/rules/workflow-risk.ts`, as warnings instead of high-risk findings, and no longer reports documentation, test files, or fixtures for a word. Files matching `rules.sensitiveFiles.patterns`, which include workflows, `**/auth/**`, `**/permissions/**`, and `**/migrations/**` by default, are still high. With `check.failOn: high`, a pull request that only touches such word matches no longer fails; add a glob, such as `**/billing/**`, to keep an area high.

## 0.36.0 - 2026-10-29

### Added

- `workflow-risk` warns about write scopes under a workflow's top-level `permissions:`, such as `contents: write` or `id-token: write`, which every job gets, and about new workflows that set no permissions and so get the repository's default token permissions. Job-level writes, read scopes, and reusable workflows are not reported.

## 0.35.0 - 2026-10-29

### Added

- `insecure-infrastructure` rule. It reports IAM policies that allow every action, as a high-risk finding, and warns when Terraform or CloudFormation turns off encryption, allows TLS 1.0 or 1.1, turns off CloudTrail logging or log file validation, or allows IMDSv1 with `http_tokens = "optional"`. A statement that denies every action is not reported. `rules.insecureInfrastructure.enabled` turns it off.

## 0.34.0 - 2026-10-29

### Added

- `dockerfile-risk` rule. It warns about Dockerfile base images without a version tag or with `latest`, remote `ADD` downloads without `--checksum`, secrets passed through `ENV` or `ARG`, which the image and its history keep, and a final `USER root`. It reads `Dockerfile`, `Containerfile`, `Dockerfile.*`, and `*.dockerfile`, joins continued lines, and can be turned off with `rules.dockerfileRisk.enabled`.

## 0.33.0 - 2026-10-29

### Security

- zod is upgraded from 3.25 to 4.6.7, which fixes GHSA-mrhx-c7xc-m3w5, unbounded memory use when validating oversized constrained collections. The configuration comes from the base commit, so a pull request could not reach it, but the bundled action carried the vulnerable version. Every configuration parses to the same values as before.

### Changed

- Invalid configuration messages use zod 4's wording, such as `risk.largeDiff.maxFiles: Too small: expected number to be >0`. The file and the field are named as before.

## 0.32.0 - 2026-10-27

### Fixed

- Scoped npm packages, such as `@types/node` and `@babel/core`, are read from `package.json`. They were skipped, so they were missing from the Dependency Changes table, and `risky-dependency-version` and `stale-lockfile` did not see their changes. `lookalike-dependency` still compares only unscoped names.

## 0.31.0 - 2026-10-27

### Added

- An optional AI Summary section, off by default. With `ai.enabled: true` and the new `ai-api-key` input, the review sends the redacted diff of the reviewed files and the findings to a language model, `claude-opus-5-5` by default, and shows a short overview and up to five concerns for the reviewer. The reply must match a JSON schema, concerns about files the model was not shown are dropped, and the text is escaped with mentions, references, and URLs in code spans. The summary cannot change the risk level, the findings, or the check, and a missing key or failed request leaves it out with a log line. `ai.maxInputCharacters` and `ai.timeoutSeconds` bound the request.

## 0.30.0 - 2026-10-27

### Added

- Maven and Gradle in the dependency checks: the Dependency Changes table, `lookalike-dependency`, `risky-dependency-version`, and `stale-lockfile` read `<dependency>` blocks in `pom.xml` across lines, `"group:artifact:version"` strings and `group:`/`name:`/`version:` maps in `build.gradle` and `build.gradle.kts`, and `[libraries]` in `libs.versions.toml`. Dependencies are named `group:artifact`. `+`, `latest.release`, `LATEST`, `RELEASE`, and ranges such as `[1.0,)` are open versions, a version left to a BOM or parent POM shows as `managed` and is not reported, `gradle.lockfile` is the lockfile for a build script in its own directory, and the bundled list of popular packages has the most used Maven artifacts.

## 0.29.0 - 2026-10-27

### Added

- Composer and NuGet in the dependency checks: the Dependency Changes table, `lookalike-dependency`, `risky-dependency-version`, and `stale-lockfile` read `vendor/name` entries in `composer.json`, `<PackageReference>`, `<PackageVersion>`, and `<GlobalPackageReference>` in `*.csproj`, `*.fsproj`, `*.vbproj`, and `Directory.*.props`, and `<package>` in `packages.config`. `composer.lock` and the project's own `packages.lock.json` are the lockfiles, and the bundled list of popular packages has the most used Packagist and NuGet packages.

## 0.28.0 - 2026-10-27

### Added

- Go modules in the dependency checks: the Dependency Changes table, `lookalike-dependency`, `risky-dependency-version`, and `stale-lockfile` read `require` lines and `require ( ... )` blocks in `go.mod`, including hunks that start inside a block, and skip `replace` and `exclude` blocks. `go.sum` is the lockfile. Module paths are compared without their major version suffix, such as `/v5` or gopkg.in's `.v3`, and the bundled list of popular packages has the most used Go modules.

## 0.27.0 - 2026-10-27

### Added

- `stale-lockfile` rule, a warning for a manifest whose dependencies change while its lockfile, such as `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `poetry.lock`, `uv.lock`, `Pipfile.lock`, `Gemfile.lock`, or `Cargo.lock`, is not part of the pull request. It only reports manifests whose repository has the lockfile on the base commit, in the manifest's directory or above, so repositories without lockfiles and workspaces with a root lockfile are handled. The action lists at most 20 directories through the contents API, only when dependencies change; the CLI looks in the working tree.

### Changed

- `docs/sample-review-comment.md` shows a `stale-lockfile` finding, since the fixture adds a dependency without updating `package-lock.json`.

## 0.26.0 - 2026-10-27

### Added

- `risky-dependency-version` rule, a warning for dependencies moved to an older version, such as `lodash` from `4.17.21` to `4.17.20` or `requests` from `>=2.31` to `>=2.0`, and for versions changed to accept any future release: no version, `*`, `latest`, or only lower bounds. Caret, tilde, and `~>` ranges are bounded and not reported, only the version parts both sides give are compared, URLs and Git sources are not compared, and pip-compile `.in` files are skipped for open versions. New npm and Cargo dependencies added as `*` or `latest` are reported too.
- Each dependency change in the JSON output has the `line` of its new version.

## 0.25.0 - 2026-10-27

### Added

- The comment lists the dependencies the pull request adds, removes, or moves to another version in a Dependency Changes table, read from `package.json`, `requirements*.txt`, `pyproject.toml`, `Pipfile`, `Gemfile`, `*.gemspec`, and `Cargo.toml`. Reordered lines are not changes, the table shows at most 30 rows within a size budget of its own, and `comment.dependencyChanges: false` leaves it out. The JSON output lists every change under `dependencyChanges`.

### Changed

- `lookalike-dependency` reads manifests through the same parser as the table.

## 0.24.0 - 2026-10-27

### Added

- `lookalike-dependency` rule, a warning for added dependencies one character away from a widely used package in the same registry, such as `expresss`, `lodahs`, or `reqeusts`: one character added, removed, or replaced, or two neighbors swapped. It reads `package.json`, `requirements*.txt`, `pyproject.toml`, `Pipfile`, `Gemfile`, `*.gemspec`, and `Cargo.toml`, and compares with a list bundled with Prism Review, so it makes no network call. PyPI names are compared as PyPI does. Short names, scoped npm packages, and the popular names themselves are not reported, and `rules.lookalikeDependencies.allowed` lists names known to be intended.

## 0.23.0 - 2026-10-27

### Added

- `review-control-change` rule, a warning for changes to `.github/CODEOWNERS`, `CODEOWNERS`, or `docs/CODEOWNERS`, and for added or removed `.gitattributes` lines that set `linguist-generated` or `linguist-vendored`. Both files are read from the base branch, so these changes decide how later pull requests are reviewed. Like `config-change`, the rule reads files matched by `ignorePaths` and cannot be suppressed inline. Other `.gitattributes` changes, such as `eol`, are not reported, and a patch too large to read is reported anyway.

## 0.22.0 - 2026-10-27

### Added

- `ignoreGenerated`, on by default, leaves files that `.gitattributes` marks `linguist-generated` or `linguist-vendored` out of the noise rules, like `ignorePaths`. The action reads `.gitattributes` from the base commit and the CLI from the current directory. Patterns follow gitattributes, so a directory pattern needs `/**`, and the last matching line wins, so `-linguist-vendored` brings files back. The rules that `ignorePaths` cannot hide still read these files, and the summary counts them apart.
- A `.gitattributes` that cannot be read logs a warning, and the review goes on with every file.

## 0.21.0 - 2026-10-27

### Added

- Each finding that points to a file names the file's owners from CODEOWNERS on an `Owners:` line, and the checklist asks whether the owners of the flagged files reviewed the change. The action reads `.github/CODEOWNERS`, `CODEOWNERS`, or `docs/CODEOWNERS` from the base commit, as GitHub does; the CLI reads them from the current directory. Owners are shown in code spans, so nobody is notified. `comment.codeOwners: false` turns this off.
- A CODEOWNERS file that cannot be read logs a warning, and the review goes on without owners.

## 0.20.0 - 2026-10-27

### Added

- Each finding in the comment and each review comment on a line ends with a `Rule:` line: the rule's id, which is what an inline suppression names, linked to the rule's section in `docs/configuration.md`. The SARIF report links each rule to its section instead of the top of the document.
- `docs/configuration.md` has sections for `large-diff` and `missing-tests`, so every rule has one. A test checks that each rule's link points at a heading that exists.

## 0.19.1 - 2026-10-27

### Added

- `action.yml` has `branding`, a `shield` icon on `purple`, which GitHub Marketplace requires to list the action.
- A Release workflow creates the GitHub release for each pushed version tag, with the tag's section of this changelog as its notes, after checking that the tag matches `package.json`. It can also be run by hand for tags pushed before it existed. `scripts/release-notes.mjs` prints the notes for any version.
- `docs/releasing.md` describes how to prepare, tag, and publish a release, including the GitHub Marketplace listing.

## 0.19.0 - 2026-10-27

### Added

- The Suggested Review Checklist asks one question for each rule that reported a finding the comment shows, most severe first and at most 8, such as whether an added credential was revoked or whether a migration can be rolled back while the previous release is still running. A review without such findings keeps the four general questions.
- `comment.checklist` adds up to 10 questions of the repository's own to every review's checklist.

### Changed

- The checklist counts toward the comment's size limit, so long custom questions leave less room for findings instead of pushing the comment over GitHub's limit.

## 0.18.0 - 2026-10-27

### Added

- The review comment marks each finding that is new since the previous review with `(new)`, and opens the findings with a line that counts new findings and the ones no longer reported, by rule. The comment ends with a hidden record of its findings, as rule ids and hashes of each finding's file and title, which the next run reads from the newest review comment's last line. The same finding on another line is not new. A first review, a dry run, a comment from an older version, or a record of more than 400 findings marks nothing.

### Changed

- The action reads the existing review comment before rendering the review, so in `append` mode it also lists comments once per run.

## 0.17.0 - 2026-10-27

### Added

- The review comment groups findings by area (Secrets, Supply Chain, Infrastructure, Code, Tests, and Review Scope) when they come from more than one, with a line that counts them per area. The most severe area comes first. When the comment reaches its size limit, the counts still include every finding and each area heading says how many are shown.
- Each finding in the JSON output has an `area` field, and each rule in the SARIF report carries its area as a tag.

### Changed

- `docs/sample-review-comment.md` shows the grouped layout.

## 0.16.0 - 2026-10-27

### Added

- `reviewComments` posts each line finding as a pull request review comment on its line, opt-in with `reviewComments.enabled`. Comments are updated in place on later runs and edited to say a finding is no longer reported instead of being deleted. Lines GitHub does not accept are skipped with a warning, and `maxComments`, 25 by default, caps how many one run posts.
- Prompt-injection fixtures and tests for instructions in base64, Markdown and HTML comments, a file name, a suppression reason that claims approval, and Unicode tag characters. None of them changes the review, and none of the injected text reaches the comment, the JSON, or the SARIF report, except a file name inside a code span.

### Changed

- `docs/roadmap.md` lists everything shipped through 0.15.0.

## 0.15.0 - 2026-10-27

### Added

- `overrides` sets rule severity for findings in matching files only, such as `risky-api: off` under `legacy/**`. The top-level `severity` applies first, then each matching entry in order. Findings without a file are not affected, and unknown rule ids fail configuration loading.

## 0.14.1 - 2026-10-27

### Fixed

- Several rule patterns took time quadratic in a line's length on crafted input, so one long line, such as `curl curl curl ...`, `{{{{...`, or `${{ ${{ ...`, could take seconds and stall a review. Every repeatable span is now bounded, and a test runs each case on a 200,000-character line under three seconds. The affected rules are `lockfile-source`, `remote-script`, `disabled-security-check`, `privileged-container`, `destructive-migration`, `sql-injection`, `workflow-risk`, `blanket-suppression`, `risky-api`, `skipped-tests`, `public-exposure`, and the inline suppression marker.

## 0.14.0 - 2026-10-27

### Added

- The CLI takes `--format json` and `--format sarif`. JSON lists the risk level, counts, findings with every line they cover, and suppressed findings with their reasons. SARIF 2.1.0 places each finding on its file and line for GitHub code scanning, with inline suppressions as in-source suppressions. `check.failOn` sets the exit status in every format.
- The `sarif-file` action input also writes the review as SARIF, for `github/codeql-action/upload-sarif`. The README shows a workflow that uploads it.

## 0.13.0 - 2026-10-27

### Added

- Inline suppressions: a `prism-review-ignore rule-id -- reason` comment after the code, or alone on the line above, acknowledges a finding on that line. Suppressed findings leave the risk level and `check.failOn` and are listed with their reasons under "Suppressed Inline" in the review. A reason is required, every line of a finding must be covered, and the rules `ignorePaths` cannot hide, such as `secret-in-diff` and `credential-file`, cannot be suppressed.

## 0.12.0 - 2026-10-27

### Added

- `sql-injection` rule warns about SQL built by inserting values into the query text, in Python, JavaScript, TypeScript, Go, Java, PHP, C#, and Ruby, including SQL built into a variable first. Parameterized queries, Prisma's tagged templates, and text that only mentions SQL words are not reported. `rules.sqlInjection.enabled` turns it off.
- `disabled-security-check` rule reports, as high, code that turns off TLS certificate verification or token signature and expiry checks, in JavaScript, Python, Go, Java, C#, PHP, Ruby, shell, and Kubernetes configuration, and warns when CSRF protection is turned off in Spring, Django, Flask, or Rails. Documentation and tests are skipped. `rules.disabledSecurityChecks.enabled` turns it off.

## 0.11.0 - 2026-10-27

### Added

- `public-exposure` rule reports, as high, Terraform, CloudFormation, and Kubernetes changes that open SSH, RDP, database, cache, search, or container API ports, or every port, to `0.0.0.0/0` or `::/0`, and that make storage buckets or databases public or grant `allUsers` access. Public web ports, private ranges, outbound rules, and deny rules are not reported. `rules.publicExposure.enabled` turns it off.
- `privileged-container` rule reports, as high, privileged containers, Docker socket mounts, and added `SYS_ADMIN` or `ALL` capabilities in Kubernetes manifests, Helm values, Compose files, and `docker run` commands, and warns about host namespaces, `allowPrivilegeEscalation: true`, and running as root. Dropped capabilities and client settings such as `DOCKER_HOST` are not reported. `rules.privilegedContainers.enabled` turns it off.

## 0.10.0 - 2026-10-27

### Added

- `unpinned-action` rule warns about third-party actions, reusable workflows, and `docker://` images added to workflows by a tag or branch instead of a full commit SHA or digest. `rules.unpinnedActions.allowedOwners` lists owners whose tags are trusted, GitHub's `actions` and `github` by default. Workflows that use Prism Review as `@v0` are reported too; the README shows how to pin it.
- `remote-script` rule warns about commands that download a script and run it unchecked, such as `curl ... | sh`, `bash <(curl ...)`, `eval "$(curl ...)"`, and PowerShell's `iex (iwr ...)`, in Dockerfiles, workflows, Makefiles, and scripts. It is high when the download uses plain HTTP. Commands continued across lines with `\` are read as one. Documentation and tests are skipped. `rules.remoteScripts.enabled` turns it off.

### Changed

- `lockfile-source` also reads package sources in `pyproject.toml`: `name @ URL` dependencies, index URLs, Poetry, uv, and PDM source tables, and inline `git` and `url` sources.

## 0.9.0 - 2026-10-27

### Added

- `lockfile-source` rule reports, as high, lockfile entries and registry settings that download packages from a host outside the allowed registries or over plain HTTP, and warns about Git dependencies and pip `--extra-index-url`. It also reports pip `--trusted-host` as high and a go.mod `replace` that swaps in a different module as a warning. It reads npm, yarn, pnpm, pip, Poetry, Pipfile, uv, Cargo, Bundler, and Go files and `.npmrc`, `.yarnrc.yml`, and `pip.conf`, before the size limit, and `rules.lockfileSources.allowedSources` adds private registries.
- `credential-file` rule reports, as high, committed private keys, key stores, Terraform state, and credential files such as `.git-credentials`, `.aws/credentials`, and `kubeconfig`, and secrets added to `.env`, `.npmrc`, `.yarnrc.yml`, and `.pypirc` files. Environment files are only reported for variables whose name ends with a secret word or URLs with a password, so public, placeholder, and local development values pass. `rules.credentialFiles.enabled` turns it off.

### Fixed

- `dependency-risk` only reported manifests at the repository root, because its default globs such as `package.json` have no `/`. Globs without a `/` in `rules.dependencyRisk.manifests` and `rules.sensitiveFiles.patterns` now match the file name in any directory, as in `.gitignore`, so `packages/ui/package.json` and `services/api/requirements.txt` are reported.

## 0.8.0 - 2026-10-27

### Added

- `workflow-risk` rule reports script injection, as high, when an untrusted context such as an issue title, pull request body, branch name, or commit message is used inside `${{ }}` in a workflow `run` or `script`. It also warns about added `pull_request_target` triggers, checkouts of pull request code, and `permissions: write-all`. Only `run` and `script` values, including multi-line blocks, count as scripts; `env:`, `with:`, `name:`, and `if:` values are data and are not reported. Index syntax and whole objects passed to `toJSON` are recognized, and `ignorePaths` does not hide workflow files. `rules.workflowRisk.enabled` turns it off.
- `destructive-migration` rule reports database migrations that drop a table or column or remove every row, as high, and that rename or redefine a column, as a warning. It reads SQL and the schema calls of Rails, Django, Alembic, Knex, Sequelize, TypeORM, Laravel, Entity Framework Core, and Ecto, and skips rollback sections and files. `rules.destructiveMigration.enabled` turns it off.
- `incomplete-review` rule reports a high-risk finding when GitHub returns its limit of 3000 files and the pull request changes more, so the files that were not reviewed cannot pass a `check.failOn` gate unnoticed.

## 0.7.0 - 2026-10-20

### Added

- `severity` sets a rule's severity, such as `missing-tests: info` or `dependency-risk: high`, or turns it off. It affects the comment, the risk level, annotations, outputs, and `check.failOn`; `large-diff: off` also turns off the size check behind the risk level, and an unknown rule id fails configuration loading.
- The action writes the review to the job summary and sets the `risk-level`, `high-count`, `warning-count`, and `finding-count` step outputs.
- For a `pull_request` run from a fork, where the token is read-only, a 403 on the comment is a warning instead of a failed run, and the review stays in the job summary. A 403 on the repository's own pull requests, on `pull_request_target`, or from a rate limit still fails.
- The comment and job summary stop listing findings before GitHub's comment size limit and say how many were left out, so a pull request with thousands of findings still gets its review.
- `ignorePaths` leaves generated, vendored, or snapshot files out of the noise rules and the size check, and the summary says how many files were ignored. Globs match dotfiles, and a file renamed into an ignored path is still reviewed unless its old path is ignored too. `secret-in-diff`, `hidden-unicode`, and `config-change` still read every file. This repository ignores its `dist/` bundles.

### Changed

- A `pull_request` run for a pull request from a fork used to fail when the read-only token could not post the comment. It now passes with a warning, and `check.failOn` still decides whether the findings fail the job. Every run also writes the review to the job summary.

## 0.6.0 - 2026-10-20

### Added

- `hidden-unicode` rule reports added lines and file names that contain bidirectional controls, as high, or invisible characters such as zero width spaces, invisible operators, Hangul fillers, and Unicode tag characters, as a warning. Patches over `security.maxPatchBytes` are still scanned. These can make code read differently from how it runs (Trojan Source, CVE-2021-42574) or hide instructions from a reviewer. The comment shows hidden characters in file names as `\u{...}` escapes. `rules.hiddenUnicode.enabled` turns it off.
- `fixtures/diffs/prompt-injection.diff` and a test that instructions aimed at an AI reviewer, including a forged review header, do not change the review or reach the comment.
- The CLI reviews a diff from standard input with `analyze --diff -`, so `git diff origin/main...HEAD | prism-review analyze --diff -` works as a pre-push check together with `check.failOn`. `--diff` also takes a file path, and `--fixture` remains as an alias. `--help` prints usage. Input that cannot be reviewed, such as an empty diff, colored output, or text with no `diff --git` section, is an error rather than an empty review that passes, and git's quoted file names and `diff.mnemonicPrefix` and `diff.noprefix` output are parsed.
- `risky-api`, `blanket-suppression`, and `skipped-tests` cover Ruby, Java, Kotlin, and PHP: `eval`, shell commands, `Marshal.load`, `.html_safe`, `Runtime.exec`, Java deserialization, `unserialize`, and PHP shell functions; `rubocop:disable all`, `@SuppressWarnings("all")`, `CHECKSTYLE:OFF`, `NOSONAR`, `@phpstan-ignore-line`, and bare `phpcs:ignore`; RSpec focus and skip blocks, Minitest `skip`, JUnit `@Disabled` and `@Ignore`, TestNG `enabled = false`, PHPUnit `markTestSkipped`, and Pest `->only()` and `->skip()`.
- The same rules cover C# and Swift: `Process.Start` with a shell, `BinaryFormatter` and other unsafe .NET deserializers, `Html.Raw`, a Swift `Process` that runs `/bin/sh`, `NSKeyedUnarchiver.unarchiveObject`, and `evaluateJavaScript` with interpolation; `#pragma warning disable` with no codes, `ReSharper disable All`, and `swiftlint:disable all`; xUnit `Skip =`, NUnit and MSTest `[Ignore]`, `XCTSkip`, and Swift Testing `.disabled`.

### Changed

- `hidden-unicode` is on by default, and the line-level rules now also read Ruby, Java, Kotlin, PHP, C#, and Swift, so workflows that use `@v0` can report new findings as soon as they pick up this release. With `check.failOn: high`, a bidirectional control character fails the job. Each rule can be turned off in `.prism-review.yml`.
- The CLI fails with a clear error when `--config` names a file that does not exist, instead of silently using the defaults, and rejects unknown options instead of ignoring them.
- `rules.missingTests.testGlobs` also matches `*_spec.rb`, `*_test.rb`, `src/test/**`, `*Test.php`, `*Tests.cs`, `*Test.cs`, `*.Tests/**`, and `*Tests.swift` by default, so changes to those files count as test changes.
- `skipped-tests` only applies each framework's markers to files of its own language, so a Go `.Skip(` call in a JavaScript test is no longer reported.

## 0.5.0 - 2026-10-20

### Added

- `risky-api` rule warns, with the line number, when a pull request adds a call that runs a string as code, starts a shell, deserializes untrusted data, or writes raw HTML in JavaScript, TypeScript, Python, or Go source. Member calls and definitions with the same name, such as `pattern.exec(input)`, `model.eval()`, and `def eval(self):`, are not reported, and test files are skipped. `rules.riskyApis.enabled` turns it off.
- `check.failOn` fails the job when the review has a finding at or above `high` or `warning`, after the comment and annotations are published, so branch protection can require Prism Review to pass. The default, `never`, keeps the current behavior. The CLI exits with status 1 under the same condition.
- `blanket-suppression` rule warns, with the line number, when a pull request adds a lint or type check suppression that names no rule: `eslint-disable` without rule names, `@ts-nocheck`, `@ts-ignore`, a bare `# noqa` or `# type: ignore`, `# pylint: disable=all`, `# mypy: ignore-errors`, `//nolint` without a linter, and Rust `allow(warnings)` or `allow(clippy::all)`. Each marker only counts in files of its own language, and targeted suppressions are not reported. `rules.blanketSuppression.enabled` turns it off.

### Changed

- `risky-api` and `blanket-suppression` are on by default, so workflows that use `@v0` report them as soon as they pick up this release. Each can be turned off in `.prism-review.yml`.

### Fixed

- The README listed six of the ten rules, described the patch size limit as running before all pattern matching, and still listed shipped annotations as roadmap work. A test now fails when a registered rule is missing from the README or `docs/configuration.md`.
- `sensitive-files` reported files such as `docs/rule-authoring.md`, `src/tokenizer.ts`, and `AUTHORS` as high risk because their paths contain `auth` or `token`. A short list of words that only look related (`author`, `tokenize`, `parole`, `secretary`) is now left out; every other path that contains a sensitive word, such as `Unauthorized.ts` or `jwtauth/`, is still reported.

## 0.4.0 - 2026-10-20

### Added

- `secret-in-diff` rule reports a high-risk finding, with the line number, when an added line contains a GitHub token, an OpenAI-style key, an AWS access key ID, or a private key header, including PGP key blocks. Patches over `security.maxPatchBytes` are still scanned. The value is redacted everywhere; `security.redaction.allowlist` exempts known test values, and `rules.secretInDiff.enabled` turns the rule off.
- `skipped-tests` rule warns, with the line number, when a pull request adds a focused or skipped test in a file matched by `rules.missingTests.testGlobs`. It recognizes Jest, Vitest, Mocha, Jasmine, and `node:test` markers, pytest and unittest skips including `skipif`, Go `.Skip` calls, and Rust `#[ignore]` in any `.rs` file. `rules.skippedTests.enabled` turns it off.
- The review comment shows the line number next to the file when a finding has one.
- `annotations.enabled` prints findings that name a file as workflow command annotations, so they appear beside the file in the pull request diff without the `checks: write` permission. `annotations.includeLowSeverity` adds `info` findings as notices.
- GitHub Enterprise Server support: API requests go to `GITHUB_API_URL`, which the runner sets for the instance, and fall back to `https://api.github.com` when it is unset.

### Changed

- `secret-in-diff` and `skipped-tests` are on by default, so workflows that use `@v0` report them as soon as they pick up this release. Each can be turned off in `.prism-review.yml`.
- `rules.missingTests.testGlobs` also matches `__tests__/` directories and Python, Go, and Rust test files by default. Changes to those files now count as test changes for `missing-tests`.
- Finding messages say "This file" instead of repeating the path; the path is shown on the `File:` line.

### Fixed

- The documented workflow permissions could not post the review comment. On a pull request, the token needs `pull-requests: write`; `issues: write` with `pull-requests: read` fails with `403 Resource not accessible by integration`. The README, the example workflow, and the dogfood workflow now request `contents: read` and `pull-requests: write`.
- A pull request file name containing backticks or newlines could add Markdown, such as headings, a fake risk level, or HTML comments, to the review comment. Paths are now shown in code spans with newlines spelled out, which also keeps @mentions and issue references in file names from notifying anyone, and finding text is escaped.
- With `dry-run: true`, a pull request file name containing a newline could issue workflow commands, such as forged annotations or `::add-mask::`, through the printed review.

## 0.3.0 - 2026-07-24

### Added

- The action loads its configuration from the pull request base commit through the contents API, so a pull request cannot relax the rules that review it.
- `config-change` rule flags any change to the configuration file, including adding, deleting, or renaming it, as high risk.
- `comment.mode: append` posts a new comment on every run.
- `npm run test:action` runs the bundled action end to end against a fake GitHub API, and CI runs it after rebuilding the bundle.
- MIT `LICENSE` file.

### Changed

- Workflows no longer need `actions/checkout`; the action reads everything through the GitHub API.
- `config-path` must be a relative path inside the repository.
- Configuration errors name the file, the base commit, and the rejected field.
- `upsert` updates the most recent comment that a bot posted starting with the marker.
- `analyzePullRequest` takes an options object with `rules` and `configPath`.
- Renamed files carry `previousPath`.
- GitHub API failures raise `GitHubApiError`, which keeps the HTTP status.
- CI runs on Node 24, the same runtime the action declares.

### Fixed

- Action inputs were read from `INPUT_GITHUB_TOKEN` instead of `INPUT_GITHUB-TOKEN`, so the action failed on every pull request with a missing `github-token` error.
- `upsert` could overwrite any comment that contained the marker, including a person's reply that quoted the review.
- `comment.mode: append` was accepted by the schema but behaved like `upsert`.
- `docs/sample-review-comment.md` listed findings in a different order than the real output.

## 0.2.0 - 2026-07-21

### Added

- `security.maxPatchBytes` drops oversized patches before redaction and analysis.
- `oversized-patch` rule reports files whose patch was not inspected.
- `security.redaction.allowlist` keeps known false positives readable.
- Mocked `fetch` tests for the GitHub client, pull request file mapping, and comment upserts.
- CI check that fails when the committed bundle is stale.

### Changed

- The action and CLI ship as self-contained bundles in `dist/`, built with esbuild.
- Type checking and tests compile into `build/` instead of `dist/`.
- The action runs on the `node24` runtime.
- GitHub API requests time out after 15 seconds, pagination stops after 30 pages, and error details are truncated.

### Fixed

- `action.yml` pointed at an entrypoint that was never generated.
- The action failed at runtime because its dependencies were not available on the runner.
- `comment.includeLowSeverity` was ignored by the Markdown renderer.
- CI did not run on pushes to `master`.
- `brace-expansion` updated to a release without the unbounded expansion advisories.

## 0.1.0 - 2026-07-15

### Added

- Deterministic pull request analysis engine with `large-diff`, `missing-tests`, `sensitive-files`, and `dependency-risk` rules.
- GitHub Action integration with a single upserted pull request comment.
- Secret redaction for patch content.
- Fixture-based CLI analysis and unit tests.
