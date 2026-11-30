import { minimatch } from "minimatch";
import { patchLines } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Server = "Apache" | "Squid" | "nginx";
type Found = { line: number; server: Server };

// Server configuration, also when a ConfigMap, Helm chart, Ansible template, or Dockerfile holds it.
const configFile =
  /\.(?:conf|cfg|nginx|vhost|ya?ml|j2|jinja2?|tpl|tmpl|template|erb)$|(?:^|\/)(?:squid[^/]*|httpd[^/]*|apache2?[^/]*|nginx[^/]*|sites-(?:available|enabled)\/[^/]+|conf\.d\/[^/]+|conf-(?:available|enabled)\/[^/]+|Dockerfile[^/]*)$/i;
const documentation = /\.(?:md|mdx|markdown|rst|txt|adoc|html?)$/i;
// Tests and local setups, such as proxies that integration tests start in a container.
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testing|testdata|fixtures?|examples?|samples?|demos?|local|dev|devcontainer|ci)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?|vendor|node_modules|\.github|\.devcontainer)\//i;
const commentLine = /^\s*(?:#|\/\/)/;

// Apache's forward proxy, and the `<Proxy *>` settings that keep it to some clients.
const apacheForwardProxy = /^\s*ProxyRequests\s+On\b/i;
const apacheRestricted = /^\s*(?:Require\s+(?:ip|host|local|forward-dns|not\s+ip|all\s+denied)\b|Deny\s+from\s+all\b|Allow\s+from\s+(?!all\b)\S)/im;
// Squid allowing every client, unless it listens only on the machine itself.
// Further ACLs on the same line must all match, so `http_access allow all localnet` is not open.
const squidAllowAll = /^\s*http_access\s+allow\s+all\s*(?:#.*)?$/i;
const squidLocalOnly = /^\s*http_port\s+(?:127\.0\.0\.1|localhost|\[::1\]):/im;
// nginx forwarding requests to whatever host they name, which needs a `resolver`.
const nginxForwardProxy = /^\s*proxy_pass\s+(?:\$scheme|https?):\/\/\$(?:http_host|host)\b/;
const nginxRestricted = /^\s*(?:deny\s+all\s*;|listen\s+(?:127\.0\.0\.1|localhost|\[::1\]):)/im;

// Squid applies the first `http_access` line that matches, so an earlier `deny all` closes the proxy.
function deniedBefore(text: string, content: string): boolean {
  const deny = /^\s*http_access\s+deny\s+all\b/im.exec(text);
  return deny !== null && deny.index < text.indexOf(content);
}

function openProxies(text: string, lines: ReturnType<typeof patchLines>): Found[] {
  const found: Found[] = [];
  for (const { line, content, added } of lines) {
    if (!added || commentLine.test(content)) {
      continue;
    }
    if (apacheForwardProxy.test(content) && !apacheRestricted.test(text)) {
      found.push({ line, server: "Apache" });
    } else if (squidAllowAll.test(content) && !squidLocalOnly.test(text) && !deniedBefore(text, content)) {
      found.push({ line, server: "Squid" });
    } else if (nginxForwardProxy.test(content) && /^\s*resolver\s/m.test(text) && !nginxRestricted.test(text)) {
      found.push({ line, server: "nginx" });
    }
  }
  return found;
}

export const openProxyRule: Rule = {
  id: "open-proxy",
  description:
    "Flags forward proxies open to every client: Apache's `ProxyRequests On` without access limits, Squid's `http_access allow all`, and nginx forwarding to the host each request names.",
  run({ files, config }) {
    if (!config.rules.openProxy.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !configFile.test(file.path) ||
        // Code that writes a configuration, such as a `squidConfig.ts` template.
        /\.(?:[cm]?[jt]sx?|py|go|rb|java|kt|rs|php|cs|sh)$/i.test(file.path) ||
        file.patch === undefined ||
        documentation.test(file.path) ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const lines = patchLines(file.patch);
      const text = lines
        .filter(({ content }) => !commentLine.test(content))
        .map(({ content }) => content)
        .join("\n");
      const found = openProxies(text, lines);
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = found.map(({ line }) => line);
      const { text: where, plural } = describeLines(lineNumbers);
      const servers = [...new Set(found.map(({ server }) => server))];
      return [
        {
          ruleId: "open-proxy",
          title: "Open forward proxy",
          severity: "high" as const,
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `${where} ${plural ? "run" : "runs"} ${listOf(servers)} as a forward proxy that any client can use. Anyone who reaches it can send traffic through the server, to the internet under its address and to internal services and cloud metadata that only the server can reach.`,
          recommendation:
            "Limit the proxy to the clients that need it, such as `Require ip 10.0.0.0/8` in Apache's `<Proxy \"*\">`, Squid's `acl localnet src ...` with `http_access allow localnet` and `http_access deny all`, or `allow` and `deny all` in nginx, or listen only on `127.0.0.1`. Turn `ProxyRequests` off when Apache only needs to be a reverse proxy, which `ProxyPass` does without it."
        }
      ];
    });
  }
};
