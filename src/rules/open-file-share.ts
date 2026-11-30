import { minimatch } from "minimatch";
import { patchLines, type PatchLine } from "../analysis/added-lines.js";
import { isTestDataPath } from "../analysis/repository-path.js";
import type { Rule } from "../analysis/rule.js";
import { describeLines, listOf } from "./line-list.js";

type Kind = "nfsWrite" | "nfsRead" | "sambaWrite" | "sambaRead" | "ftpWrite" | "ftpRead";
type Found = { line: number; kind: Kind; rootSquashOff?: boolean };

// Service configs, and the scripts, playbooks, manifests, container files, and Terraform that write them.
const configFile =
  /\.(?:conf|cfg|ini|exports|sh|bash|ya?ml|j2|tpl|tf|service)$|(?:^|\/)(?:exports(?:\.d\/[^/]+)?|user-data|smb\.conf[^/]*|vsftpd\.conf[^/]*|Dockerfile[^/]*|Containerfile|[^/]*\.dockerfile|entrypoint[^/]*)$/i;
// Tests and examples, and capture-the-flag and vulnerable-by-design labs, which open shares on purpose.
const ciOrTestSetup =
  /(?:^|[\/_.-])(?:e2e|integ\w*|tests?|testdata|fixtures?|examples?|samples?|demos?|ctf|vulhub)(?:[\/_.-]|$)|(?:^|\/)(?:hack|docs?)\//i;
const commentLine = /^\s*(?:#|;|\/\/)/;

// An NFS export to every host: `/srv/share *(rw,...)`, also `0.0.0.0/0` or `::/0`, in `/etc/exports` or
// a line a script writes there.
// The exported folder may be a variable, such as `$NFS_DIR` or `${MOUNTPOINT}`, and Ansible's
// `nfs_exports` puts the clients in their own `options` key.
const exportPath = /(?:^|[\s"'>=]|\\n)(?:\/|~\/|\$\{?\w+\}?)[\w.\/${}@-]*\s|\boptions["']?\s*[:=]\s*["']?(?:\*|0\.0\.0\.0\/0)\(/;
const worldClient = /(?:^|[\s"'])(?:\*|0\.0\.0\.0\/0|::\/0)\(([^)]{0,300})\)/g;
const readWrite = /(?:^|,)\s*rw\s*(?:,|$)/;
const noRootSquash = /(?:^|,)\s*no_root_squash\s*(?:,|$)/;

// Samba shares guests can use without a password, by section.
const sambaFile = /smb|samba/i;
const sambaSection = /^\s*\[([^\]]+)\]\s*$/;
const sambaGuest = /^\s*(?:guest\s+ok|public)\s*=\s*(?:yes|true|1)\b/i;
const sambaWritable = /^\s*(?:writ(?:e)?able|write\s+ok)\s*=\s*(?:yes|true|1)\b|^\s*read\s+only\s*=\s*(?:no|false|0)\b/i;
const sambaPrinter = /^\s*(?:printable|print\s+ok)\s*=\s*(?:yes|true|1)\b/i;

// vsftpd's anonymous login, and anonymous uploads.
const ftpAnonymous = /(?:^|[\s"'>])anonymous_enable\s*=\s*YES\b/i;
const ftpAnonymousWrite = /(?:^|[\s"'>])anon_(?:upload_enable|mkdir_write_enable|other_write_enable)\s*=\s*YES\b/i;

// `sed` substitutions, whose replacement is the text the file ends up with.
const sedSubstitution = /\bs([\/|#,])((?:\\.|(?!\1)[^\\])*)\1((?:\\.|(?!\1)[^\\])*)\1/g;
function written(content: string): string {
  if (!/\bsed\b/.test(content) || content.length > 2000) {
    return content;
  }
  return [...content.matchAll(sedSubstitution)].map((match) => ` ${match[3] ?? ""}`).join("\n");
}

function nfsExports(lines: PatchLine[]): Found[] {
  const found: Found[] = [];
  for (const { line, content: raw, added } of lines) {
    const content = written(raw);
    if (!added || commentLine.test(raw) || !exportPath.test(content)) {
      continue;
    }
    for (const [, options = ""] of content.matchAll(worldClient)) {
      const rootSquashOff = noRootSquash.test(options);
      found.push({ line, kind: readWrite.test(options) || rootSquashOff ? "nfsWrite" : "nfsRead", rootSquashOff });
      break;
    }
  }
  return found;
}

function sambaShares(lines: PatchLine[]): Found[] {
  const found: Found[] = [];
  let section: PatchLine[] = [];
  const flush = () => {
    if (section.some(({ content }) => sambaPrinter.test(content))) {
      return;
    }
    const guest = section.find(({ content, added }) => added && sambaGuest.test(content));
    if (guest !== undefined) {
      found.push({ line: guest.line, kind: section.some(({ content }) => sambaWritable.test(content)) ? "sambaWrite" : "sambaRead" });
    }
  };
  for (const line of lines) {
    if (commentLine.test(line.content)) {
      continue;
    }
    const header = sambaSection.exec(line.content);
    if (header !== null) {
      flush();
      // `[global]` sets defaults rather than a share, and `[printers]` shares printers.
      section = /^(?:global|printers|print\$)$/i.test(header[1]?.trim() ?? "") ? [] : [line];
      continue;
    }
    if (section.length > 0) {
      section.push(line);
    }
  }
  flush();
  return found;
}

function ftpAccess(lines: PatchLine[]): Found[] {
  const anonymous = lines.filter(({ content, added }) => added && !commentLine.test(content) && ftpAnonymous.test(written(content)));
  if (anonymous.length === 0) {
    return [];
  }
  const upload = lines.some(({ content }) => !commentLine.test(content) && ftpAnonymousWrite.test(written(content)));
  return anonymous.map(({ line }) => ({ line, kind: upload ? ("ftpWrite" as const) : ("ftpRead" as const) }));
}

const phrases: Record<Kind, string> = {
  nfsWrite: "exports a folder over NFS to any host, with write access",
  nfsRead: "exports a folder over NFS to any host",
  sambaWrite: "shares a Samba folder that guests can write to without a password",
  sambaRead: "shares a Samba folder that guests can read without a password",
  ftpWrite: "lets anonymous FTP users log in and upload",
  ftpRead: "lets anonymous FTP users log in"
};
const writable = new Set<Kind>(["nfsWrite", "sambaWrite", "ftpWrite"]);

export const openFileShareRule: Rule = {
  id: "open-file-share",
  description:
    "Flags file shares open to anyone: NFS exports to `*` or `0.0.0.0/0`, Samba shares with `guest ok = yes`, and vsftpd's anonymous login, high when they allow writes.",
  run({ files, config }) {
    if (!config.rules.openFileShare.enabled) {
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

      const lines = patchLines(file.patch);
      const found = [...nfsExports(lines), ...(sambaFile.test(file.path) ? sambaShares(lines) : []), ...ftpAccess(lines)];
      if (found.length === 0) {
        return [];
      }

      const lineNumbers = [...new Set(found.map(({ line }) => line))].sort((left, right) => left - right);
      const { text } = describeLines(lineNumbers);
      // The write form of a service covers its read-only form.
      const present = new Set(found.map((entry) => entry.kind));
      const kinds = (Object.keys(phrases) as Kind[]).filter(
        (kind) => present.has(kind) && !(kind.endsWith("Read") && present.has(kind.replace("Read", "Write") as Kind))
      );
      const write = kinds.some((kind) => writable.has(kind));
      const rootSquashOff = found.some((entry) => entry.rootSquashOff === true);
      return [
        {
          ruleId: "open-file-share",
          title: "File share open to anyone",
          severity: write ? ("high" as const) : ("warning" as const),
          file: file.path,
          line: lineNumbers[0],
          lines: lineNumbers,
          message: `In ${text.charAt(0).toLowerCase()}${text.slice(1)}, the change ${listOf(kinds.map((kind) => phrases[kind]))}. Anyone who reaches the service can ${write ? "read, replace, and plant files there, such as scripts and binaries other machines run" : "read every file there"}${rootSquashOff ? ", and `no_root_squash` lets a client's root user act as root on the export" : ""}.`,
          recommendation:
            "Export NFS folders only to the hosts or subnets that need them, keep `root_squash`, and prefer Kerberos with `sec=krb5p`. Turn off Samba guest access and anonymous FTP, or keep guests read-only on a share that is meant to be public. Keep file services on a private network, never on the internet."
        }
      ];
    });
  }
};
