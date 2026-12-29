#!/usr/bin/env node
/**
 * discover-posts.js — list anthropic.com posts that manifest.json does not track.
 *
 * Reads https://www.anthropic.com/sitemap.xml (every post with a <lastmod>),
 * keeps post-like paths (/news, /research, /engineering, /features, /institute),
 * and dedupes by slug, because one post can be served under several of those
 * prefixes (see tasks/lessons.md, 2026-12-15). The index pages show only their
 * first page; the sitemap lists everything, so this catches posts the index
 * scan misses (2026-12-29: /research/oss-scanner-dec-2026 was not on /research).
 *
 * Usage:
 *   node scripts/discover-posts.js            # untracked posts modified in the last 14 days
 *   node scripts/discover-posts.js --since 2026-12-01
 *   node scripts/discover-posts.js --all      # every untracked post
 *
 * Read-only: prints candidates; adding them stays with the orchestrator.
 * <lastmod> changes on edits too, so check each page's published date.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8"));
const args = process.argv.slice(2);
const all = args.includes("--all");
const sinceIdx = args.indexOf("--since");
const since = all
  ? ""
  : sinceIdx >= 0
    ? args[sinceIdx + 1]
    : new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10);

const POST = /^https:\/\/www\.anthropic\.com\/(news|research|engineering|features|institute)\/[a-z0-9-]+\/?$/;
const slug = (u) => u.replace(/\/$/, "").split("/").pop();
const tracked = new Set(manifest.sources.map((s) => slug(s.source_url)));

let xml;
try {
  xml = execFileSync("curl", ["-sfL", "--max-time", "60", "-A", "Mozilla/5.0", "https://www.anthropic.com/sitemap.xml"], {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
} catch (e) {
  console.error("ERROR: could not fetch sitemap.xml:", e.message);
  process.exit(2);
}

const rows = [];
for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>)?/g)) {
  const [, url, lastmod = ""] = m;
  if (!POST.test(url) || tracked.has(slug(url))) continue;
  if (since && lastmod.slice(0, 10) < since) continue;
  rows.push({ lastmod: lastmod.slice(0, 10), url });
}
rows.sort((a, b) => (a.lastmod < b.lastmod ? 1 : -1));
for (const r of rows) console.log(`${r.lastmod || "----------"}  ${r.url}`);
console.log(`\n${rows.length} untracked post(s)${since ? ` with lastmod >= ${since}` : ""}`);
