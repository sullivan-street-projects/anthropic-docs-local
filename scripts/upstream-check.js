#!/usr/bin/env node
/**
 * upstream-check.js — tell which docs-site sources changed upstream since they
 * were last verified, without re-reading curated local files.
 *
 * Curated mirrors (models/overview.md, api/*.md, claude-code/hooks.md, ...) are
 * condensations, so comparing them with the live page always shows a diff.
 * Instead we hash the live raw `.md` endpoint (normalised) and compare it with
 * `upstream_sha256` recorded in manifest.json the last time someone verified
 * the local file against it.
 *
 * Usage:
 *   node scripts/upstream-check.js                 # report CHANGED / UNCHANGED / NO-BASELINE / ERROR
 *   node scripts/upstream-check.js --record id ... # store the current upstream hash for these ids
 *
 * Only --record writes manifest.json; run it from the orchestrator (single writer),
 * and only for sources whose local file you actually checked against the live page.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const MANIFEST = path.join(ROOT, "manifest.json");
const DOCS_HOST = /^https:\/\/(platform|code)\.claude\.com\/docs\//;

function normalise(text) {
  // The sites prepend site chrome that is not page content: a YAML block
  // (platform pages: title/url/description; code.claude.com since Dec 2026: an
  // `agent:` search-API hint) and a "Documentation Index" blockquote. Strip both,
  // so a site-wide chrome change doesn't flag every page as CHANGED.
  return text
    .replace(/\r\n/g, "\n")
    .replace(/^---\n[\s\S]*?\n---\n\s*/, "")
    .replace(/^> ## Documentation Index\n(> .*\n)*\n?/, "")
    .trim();
}

function upstreamHash(url) {
  const body = execFileSync("curl", ["-sfL", "--max-time", "60", url.replace(/\/$/, "") + ".md"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  return crypto.createHash("sha256").update(normalise(body)).digest("hex");
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
const args = process.argv.slice(2);
const record = args[0] === "--record" ? new Set(args.slice(1)) : null;

const sources = manifest.sources.filter(
  (s) => DOCS_HOST.test(s.source_url) && (!record || record.has(s.id)),
);
if (record) {
  for (const id of record) {
    if (!sources.find((s) => s.id === id)) console.error(`not a docs-site source: ${id}`);
  }
}

let changed = 0;
for (const s of sources) {
  let h;
  try {
    h = upstreamHash(s.source_url);
  } catch (e) {
    console.log(`ERROR        ${s.id}  ${s.source_url}`);
    continue;
  }
  if (record) {
    s.upstream_sha256 = h;
    console.log(`RECORDED     ${s.id}`);
  } else if (!s.upstream_sha256) {
    console.log(`NO-BASELINE  ${s.id}`);
  } else if (s.upstream_sha256 !== h) {
    changed++;
    console.log(`CHANGED      ${s.id}  ${s.local_path}`);
  } else {
    console.log(`UNCHANGED    ${s.id}`);
  }
}

if (record) {
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
} else {
  console.log(`\n${changed} changed upstream since last verification`);
}
