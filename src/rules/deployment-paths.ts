// Paths and files that tell a deployment apart from a developer's local stack, shared by the rules
// that judge service settings.

// Deployment files: Compose, Kubernetes manifests, Helm values, environment files, Terraform, and
// container files.
export const deploymentFile = /\.(?:ya?ml|env|tf|tfvars|ini|conf|json)$|(?:^|\/)(?:\.env(?:\.[^/]*)?|Dockerfile[^/]*|[^/]*\.dockerfile)$/i;
// Development and local setups, where defaults are expected, templates of environment files, CI
// service containers, and tests and examples.
export const developmentOrExample =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testing|testdata|fixtures?|examples?|samples?|demos?|local|localhost|dev|development|devcontainer|override|tilt|skaffold|sandbox|playground|tutorials?|workshops?|labs?|ci)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?|\.devcontainer|\.github|\.circleci|\.gitlab|\.buildkite|src\/main\/docker)\/|(?:^|\/)(?:\.gitlab-ci\.ya?ml|\.travis\.ya?ml|azure-pipelines[^/]*\.ya?ml|bitbucket-pipelines\.ya?ml|cloudbuild\.ya?ml)$|\.env(?:\.[\w-]+)*\.(?:example|sample|template|tmpl|dist|defaults?)$|\.(?:example|sample|template)\.(?:ya?ml|env)$/i;
// Compose files and bare `.env` files are most often a developer's local stack, so they count only
// where the path says they deploy something. Compose files go by other names too, such as
// `keycloak.yml`, so a top-level `services:` without a `kind:` marks one.
const composeFile = /(?:^|\/)[^/]*compose[^/]*\.ya?ml$/i;
const bareEnvFile = /(?:^|\/)\.env$/i;
const composeServices = /^services:\s*$/m;
const kubernetesKind = /^kind:/m;
export const deployedPath = /(?:^|[\/_.-])(?:prod|production|deploy\w*|infra\w*|ops|stack|swarm|release|live|hosting|server|servers|vps|k8s|helm)(?:[\/_.-]|$)/i;

// A Compose or bare `.env` file outside a deployment path.
export function isLocalStack(path: string, content: string): boolean {
  const compose = composeFile.test(path) || (/\.ya?ml$/i.test(path) && composeServices.test(content) && !kubernetesKind.test(content));
  return (compose || bareEnvFile.test(path)) && !deployedPath.test(path);
}
