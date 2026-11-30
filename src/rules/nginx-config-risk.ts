import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "alias" | "ssrf" | "splitting";
type Found = { line: number; kind: Kind };

// nginx configuration, also when a ConfigMap, Helm chart, or Ansible template holds it.
const configFile =
  /\.(?:conf|nginx|vhost|ya?ml|j2|jinja2?|tpl|tmpl|template|erb)$|(?:^|\/)(?:nginx[^/]*|sites-(?:available|enabled)\/[^/]+|conf\.d\/[^/]+|vhosts?\.d\/[^/]+|Dockerfile[^/]*)$/i;
const ciOrTestSetup = /(?:^|[\/_.-])(?:e2e|integ|tests?|testdata|fixtures?|examples?|samples?|demos?)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*#/;

// `location /static {` with a prefix that does not end in a slash; regular expression locations aside.
const prefixLocation = /^\s*location\s+(?:\^~\s+|=\s+)?(\/[^\s{;]*)\s*\{/;
const aliasDirective = /^\s*alias\s+([^;\s]+)\s*;/;
// `proxy_pass` to a host taken from the request: a query argument, a header, or a cookie.
const requestHostProxy = /^\s*proxy_pass\s+(?:https?:\/\/)?\$(?:arg|http|cookie)_\w+/;
// `$uri` and `$document_uri` hold the decoded path, so `%0d%0a` in a request becomes a line break in a
// response header, or in a request header nginx sends upstream.
const decodedUriInHeader = /^\s*(?:return\s+30[1278]|rewrite\s|add_header\s|proxy_set_header\s|more_set_headers\s)[^#\n]*\$(?:uri|document_uri)\b/;

function blockEnd(lines: PatchLine[], index: number): number {
  let depth = 0;
  for (let position = index; position < Math.min(lines.length, index + 80); position += 1) {
    const content = lines[position]?.content ?? "";
    if (position > index && lines[position]?.startsHunk) {
      return position;
    }
    depth += (content.match(/\{/g)?.length ?? 0) - (content.match(/\}/g)?.length ?? 0);
    if (depth <= 0) {
      return position + 1;
    }
  }
  return Math.min(lines.length, index + 80);
}

function risks(lines: PatchLine[]): Found[] {
  const found: Found[] = [];
  lines.forEach(({ line, content, added }, index) => {
    if (commentLine.test(content)) {
      return;
    }
    const location = prefixLocation.exec(content)?.[1];
    if (location !== undefined && !location.endsWith("/") && !location.includes("$")) {
      const block = lines.slice(index + 1, blockEnd(lines, index));
      // `internal` locations answer only nginx's own redirects, such as `X-Accel-Redirect`.
      if (block.some(({ content: text }) => /^\s*internal\s*;/.test(text))) {
        return;
      }
      for (const inner of block) {
        const alias = aliasDirective.exec(inner.content)?.[1];
        // `alias /srv/static/;` under `location /static`: `/static../app.env` reads `/srv/app.env`.
        if (alias !== undefined && alias.endsWith("/") && !alias.includes("$") && (added || inner.added)) {
          found.push({ line: inner.line, kind: "alias" });
        }
      }
      return;
    }
    if (!added) {
      return;
    }
    if (requestHostProxy.test(content)) {
      found.push({ line, kind: "ssrf" });
    } else if (decodedUriInHeader.test(content)) {
      found.push({ line, kind: "splitting" });
    }
  });
  return found;
}

const phrases: Record<Kind, string> = {
  alias: "serves an `alias` that ends in a slash under a location that does not, so a request such as `/static../` reads the folder above it",
  ssrf: "sends `proxy_pass` to a host taken from the request, so anyone can make the server fetch internal addresses and cloud metadata",
  splitting: "puts `$uri`, which nginx decodes, in a redirect or header, so an encoded line break in the path can add headers to the response"
};

export const nginxConfigRiskRule: Rule = {
  id: "nginx-config-risk",
  description:
    "Flags nginx settings that open the server to attacks: `alias` path traversal from a missing trailing slash, `proxy_pass` to a host from the request, and `$uri` in redirects and headers, which allows header injection.",
  run({ files, config }) {
    if (!config.rules.nginxConfigRisk.enabled) {
      return [];
    }

    const testGlobs = config.rules.missingTests.testGlobs;

    return files.flatMap((file) => {
      if (
        !configFile.test(file.path) ||
        file.patch === undefined ||
        ciOrTestSetup.test(file.path) ||
        isTestDataPath(file.path) ||
        testGlobs.some((glob) => minimatch(file.path, glob))
      ) {
        return [];
      }

      const found = risks(patchLines(file.patch));
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      const kinds = (Object.keys(phrases) as Kind[]).filter((kind) => found.some((entry) => entry.kind === kind));
      const high = kinds.includes("alias") || kinds.includes("ssrf");
      return [
        {
          ruleId: "nginx-config-risk",
          title: "Risky nginx configuration",
          severity: high ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the configuration ${listOf(kinds.map((kind) => phrases[kind]))}.`,
          recommendation:
            "End the location and the `alias` path the same way, both with a slash or both without, such as `location /static/ { alias /srv/static/; }`. Proxy only to fixed upstreams or a `map` of allowed hosts. Use `$request_uri`, which stays encoded, in redirects and headers."
        }
      ];
    });
  }
};
