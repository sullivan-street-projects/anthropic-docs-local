#!/usr/bin/env node

/**
 * Validation script for anthropic-docs-local
 *
 * Five-layer validation architecture (inspired by engineering/demystifying-evals):
 *   Layer 1 - Schema:    JSON structure, enum values, required fields
 *   Layer 2 - Reference: Manifest <-> file consistency, orphan detection
 *   Layer 3 - Content:   Frontmatter completeness, timestamp alignment
 *   Layer 4 - Integrity: Confidence types, staleness detection, hash verification
 *   Layer 5 - Meta:      Memory files, optimization plan, synthesis log
 *
 * Usage: node scripts/validate.js [--quick]
 *   --quick: Run only Layer 1 (schema) for fast sanity checks
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const MANIFEST_PATH = path.join(ROOT, "manifest.json");

const isQuick = process.argv.includes("--quick");

// Valid enums (single source of truth — must match schemas/)
const VALID_CATEGORIES = [
  "api",
  "models",
  "sdks",
  "claude-code",
  "agent-sdk",
  "skills",
  "cookbooks",
  "release-notes",
  "github-repos",
  "research",
  "news",
  "engineering",
];

const VALID_SOURCE_TYPES = [
  "github-raw",
  "github-api",
  "web-extracted",
  "manual",
  "arxiv-pdfs",
];

const VALID_LIFECYCLE_STATUSES = ["active", "legacy", "deprecated", "archived"];

// Tracking
let errors = [];
let warnings = [];

function error(msg) {
  errors.push(msg);
  console.error(`  ❌ ${msg}`);
}

function warn(msg) {
  warnings.push(msg);
  console.warn(`  ⚠️  ${msg}`);
}

function ok(msg) {
  console.log(`  ✓ ${msg}`);
}

// Parse YAML frontmatter from markdown
function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;

  const yaml = match[1];
  const result = {};

  // Simple YAML parser for flat key-value pairs
  yaml.split("\n").forEach((line) => {
    const colonIndex = line.indexOf(":");
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();
      // Remove quotes if present
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      result[key] = value;
    }
  });

  return result;
}

// ═══════════════════════════════════════════════════════════
// Layer 1: Schema Validation
// ═══════════════════════════════════════════════════════════

function validateSchema(manifest) {
  console.log("\n📋 Layer 1: Schema Validation\n");

  // Required top-level fields
  if (!manifest.schema_version) {
    error("manifest.json missing schema_version");
  } else if (!/^\d+\.\d+\.\d+$/.test(manifest.schema_version)) {
    error(`Invalid schema_version format: ${manifest.schema_version}`);
  } else {
    ok(`schema_version: ${manifest.schema_version}`);
  }

  if (!manifest.last_full_update) {
    error("manifest.json missing last_full_update");
  } else {
    ok(`last_full_update: ${manifest.last_full_update}`);
  }

  // Metadata consistency: the manifest keeps a duplicate copy of these
  // timestamps under `metadata`. The validator and staleness logic read the
  // TOP-LEVEL fields, so a nested copy that silently drifts (e.g. a reconcile
  // step updating only `metadata.last_full_update`) would make the dates lie.
  // Flag any drift so the top-level field stays the single source of truth.
  if (manifest.metadata && typeof manifest.metadata === "object") {
    for (const key of ["last_full_update", "last_discovery_run"]) {
      if (
        manifest.metadata[key] !== undefined &&
        manifest[key] !== undefined &&
        manifest.metadata[key] !== manifest[key]
      ) {
        error(
          `metadata.${key} (${manifest.metadata[key]}) disagrees with top-level ${key} (${manifest[key]}) — top-level is authoritative; sync them`,
        );
      }
    }
    ok("metadata timestamps consistent with top-level fields");
  }

  if (!Array.isArray(manifest.sources)) {
    error("manifest.json missing sources array");
    return null;
  }

  ok(`sources: ${manifest.sources.length} entries`);

  // Same-post check: anthropic.com serves one post under several prefixes
  // (/engineering/X 308s to /research/X; /news/X and /research/X can both be
  // live). Discovery compares full URLs, so the same post can be added twice
  // (2026-12-15: news/distillation-defenses duplicated research-distillation-defenses).
  const bySlug = new Map();
  for (const s of manifest.sources) {
    const m = (s.source_url || "").match(
      /^https:\/\/www\.anthropic\.com\/(?:news|research|engineering|features|institute)\/([^/?#]+)\/?$/,
    );
    if (m) bySlug.set(m[1], [...(bySlug.get(m[1]) || []), s.id]);
  }
  for (const [slug, idsForSlug] of bySlug) {
    if (idsForSlug.length > 1) {
      warn(`same anthropic.com post tracked twice (slug "${slug}"): ${idsForSlug.join(", ")}`);
    }
  }

  // Validate each source entry
  const ids = new Set();
  const paths = new Set();

  manifest.sources.forEach((source, i) => {
    const prefix = `sources[${i}]`;
    const label = source.id || `index ${i}`;

    // Required fields
    if (!source.id) {
      error(`${prefix} missing id`);
    } else {
      if (ids.has(source.id)) {
        error(`${prefix} duplicate id: ${source.id}`);
      }
      if (!/^[a-z0-9-]+$/.test(source.id)) {
        error(`${prefix} invalid id format: ${source.id}`);
      }
      ids.add(source.id);
    }

    if (!source.name) error(`${prefix} (${label}) missing name`);

    if (!source.category) {
      error(`${prefix} (${label}) missing category`);
    } else if (!VALID_CATEGORIES.includes(source.category)) {
      error(`${prefix} (${label}) invalid category: ${source.category}`);
    }

    if (!source.local_path) {
      error(`${prefix} (${label}) missing local_path`);
    } else {
      if (paths.has(source.local_path)) {
        error(
          `${prefix} (${label}) duplicate local_path: ${source.local_path}`,
        );
      }
      paths.add(source.local_path);

      // Path-containment guard: local_path must stay inside ROOT. The update
      // pipeline does `path.join(ROOT, local_path)` and WRITES there, so a
      // value that is absolute or escapes with `..` would let a manifest entry
      // fetch-and-write outside the repo. (Mirrors the SDKs' Nov-2026 fix that
      // rejects path parameters like ".;x" / "..;x" — same injection class.)
      const lp = source.local_path;
      const resolved = path.resolve(ROOT, lp);
      const rootPrefix = ROOT.endsWith(path.sep) ? ROOT : ROOT + path.sep;
      if (
        path.isAbsolute(lp) ||
        lp.split(/[\\/]/).includes("..") ||
        !resolved.startsWith(rootPrefix)
      ) {
        error(
          `${prefix} (${label}) unsafe local_path escapes repo root: ${lp}`,
        );
      }
    }

    if (!source.source_url) error(`${prefix} (${label}) missing source_url`);

    if (!source.source_type) {
      error(`${prefix} (${label}) missing source_type`);
    } else if (!VALID_SOURCE_TYPES.includes(source.source_type)) {
      error(`${prefix} (${label}) invalid source_type: ${source.source_type}`);
    }

    if (!source.last_fetched)
      error(`${prefix} (${label}) missing last_fetched`);

    // Optional field type checks
    if (
      source.confidence !== undefined &&
      typeof source.confidence !== "number"
    ) {
      error(
        `${prefix} (${label}) confidence must be a number, got ${typeof source.confidence}: ${JSON.stringify(source.confidence)}`,
      );
    } else if (
      typeof source.confidence === "number" &&
      (source.confidence < 0 || source.confidence > 1)
    ) {
      error(
        `${prefix} (${label}) confidence must be 0.0-1.0, got ${source.confidence}`,
      );
    }

    if (
      source.lifecycle_status &&
      !VALID_LIFECYCLE_STATUSES.includes(source.lifecycle_status)
    ) {
      error(
        `${prefix} (${label}) invalid lifecycle_status: ${source.lifecycle_status}`,
      );
    }

    if (
      source.upstream_sha256 !== undefined &&
      !/^[a-f0-9]{64}$/.test(source.upstream_sha256)
    ) {
      error(`${prefix} (${label}) upstream_sha256 must be a 64-char hex digest`);
    }

    // Validate papers array for arxiv-pdfs type
    if (source.source_type === "arxiv-pdfs" && source.papers) {
      source.papers.forEach((paper, j) => {
        if (!paper.file) error(`${prefix}.papers[${j}] missing file`);
        if (!paper.arxiv) error(`${prefix}.papers[${j}] missing arxiv`);
        if (!paper.title) error(`${prefix}.papers[${j}] missing title`);
      });
    }
  });

  return { ids, paths };
}

// ═══════════════════════════════════════════════════════════
// Layer 2: Reference Validation
// ═══════════════════════════════════════════════════════════

function validateReferences(manifest, manifestPaths) {
  console.log("\n📁 Layer 2: Reference Validation\n");

  let checked = 0;
  let skipped = 0;
  let missing = 0;

  manifest.sources.forEach((source) => {
    const filePath = path.join(ROOT, source.local_path);

    // Skip PDF files and arxiv-pdfs index entries
    if (
      source.local_path.endsWith(".pdf") ||
      source.source_type === "arxiv-pdfs"
    ) {
      if (source.source_type === "arxiv-pdfs" && source.papers) {
        const paperDir = path.dirname(path.join(ROOT, source.local_path));
        source.papers.forEach((paper) => {
          const pdfPath = path.join(paperDir, paper.file);
          if (!fs.existsSync(pdfPath)) {
            error(`Missing PDF: ${paper.file} (${source.id})`);
            missing++;
          }
        });
      }
      skipped++;
      return;
    }

    // Check file exists
    if (!fs.existsSync(filePath)) {
      error(`Missing file: ${source.local_path} (${source.id})`);
      missing++;
      return;
    }

    checked++;
  });

  ok(
    `${checked} files found (${skipped} non-markdown skipped${missing > 0 ? `, ${missing} missing` : ""})`,
  );

  // Orphan detection — check all content directories
  console.log("");
  const dirs = [
    "api",
    "models",
    "sdks",
    "claude-code",
    "agent-sdk",
    "skills",
    "cookbooks",
    "release-notes",
    "github-repos",
    "research",
    "news",
    "engineering",
  ];

  let orphans = 0;

  dirs.forEach((dir) => {
    const dirPath = path.join(ROOT, dir);
    if (!fs.existsSync(dirPath)) return;

    function scanDir(currentPath, relativePath) {
      const entries = fs.readdirSync(currentPath, { withFileTypes: true });
      entries.forEach((entry) => {
        const fullPath = path.join(currentPath, entry.name);
        const relPath = path.join(relativePath, entry.name);

        if (entry.isDirectory()) {
          scanDir(fullPath, relPath);
        } else if (entry.name.endsWith(".md")) {
          if (!manifestPaths.has(relPath)) {
            warn(`Orphan file not in manifest: ${relPath}`);
            orphans++;
          }
        }
      });
    }

    scanDir(dirPath, dir);
  });

  if (orphans === 0) {
    ok("No orphan markdown files found");
  }
}

// ═══════════════════════════════════════════════════════════
// Layer 3: Content Validation
// ═══════════════════════════════════════════════════════════

function validateContent(manifest) {
  console.log("\n📝 Layer 3: Content Validation\n");

  let checked = 0;
  let timestampMismatches = 0;

  manifest.sources.forEach((source) => {
    // Skip non-markdown
    if (!source.local_path.endsWith(".md")) return;
    if (source.source_type === "arxiv-pdfs") return;

    const filePath = path.join(ROOT, source.local_path);
    if (!fs.existsSync(filePath)) return;

    const content = fs.readFileSync(filePath, "utf-8");
    const frontmatter = parseFrontmatter(content);

    if (!frontmatter) {
      error(`Missing frontmatter: ${source.local_path}`);
      return;
    }

    // Required frontmatter fields
    const required = [
      "title",
      "source_url",
      "source_type",
      "fetched_at",
      "category",
    ];
    required.forEach((field) => {
      if (!frontmatter[field]) {
        error(`${source.local_path} frontmatter missing: ${field}`);
      }
    });

    // Category consistency
    if (frontmatter.category && frontmatter.category !== source.category) {
      warn(
        `${source.local_path} category mismatch: frontmatter=${frontmatter.category}, manifest=${source.category}`,
      );
    }

    // Source type consistency
    if (
      frontmatter.source_type &&
      frontmatter.source_type !== source.source_type
    ) {
      warn(
        `${source.local_path} source_type mismatch: frontmatter=${frontmatter.source_type}, manifest=${source.source_type}`,
      );
    }

    // Timestamp consistency (fetched_at vs last_fetched)
    if (frontmatter.fetched_at && source.last_fetched) {
      const fmDate = frontmatter.fetched_at.split("T")[0];
      const manDate = source.last_fetched.split("T")[0];
      if (fmDate !== manDate) {
        warn(
          `${source.local_path} timestamp mismatch: frontmatter=${fmDate}, manifest=${manDate}`,
        );
        timestampMismatches++;
      }
    }

    checked++;
  });

  ok(`Checked ${checked} files for content consistency`);
  if (timestampMismatches > 0) {
    warn(
      `${timestampMismatches} timestamp mismatch(es) between frontmatter and manifest`,
    );
  }
}

// ═══════════════════════════════════════════════════════════
// Layer 4: Integrity Validation
// ═══════════════════════════════════════════════════════════

function validateIntegrity(manifest) {
  console.log("\n🔒 Layer 4: Integrity Validation\n");

  const lastUpdate = new Date(manifest.last_full_update);
  const STALENESS_THRESHOLD_DAYS = 30;
  let staleCount = 0;
  let hashMismatches = 0;
  let hashesChecked = 0;
  let truncationSuspects = 0;

  // Markers that indicate a web-extracted fetch was cut off mid-document.
  // WebFetch summarizes/extracts and can silently truncate long pages (e.g. a
  // multi-section threat report), leaving a partial mirror. Flag these so they
  // get re-fetched rather than shipping incomplete content.
  const TRUNCATION_MARKERS = [
    "truncated in source material",
    "was truncated during extraction",
    "Content continues but was truncated",
    "content continues in the source",
    "[content truncated",
    "[truncated",
  ];

  manifest.sources.forEach((source) => {
    // Staleness detection
    if (source.last_fetched) {
      const fetchDate = new Date(source.last_fetched);
      const daysBehind = Math.floor(
        (lastUpdate - fetchDate) / (1000 * 60 * 60 * 24),
      );
      if (daysBehind > STALENESS_THRESHOLD_DAYS) {
        warn(
          `Stale source: ${source.id} — ${daysBehind} days behind last_full_update`,
        );
        staleCount++;
      }
    }

    // SHA-256 hash verification (for any source with a stored hash, .md or binary
    // such as PDFs — readFileSync returns a Buffer, so the digest covers raw bytes)
    if (source.sha256) {
      const filePath = path.join(ROOT, source.local_path);
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath);
        const hash = crypto.createHash("sha256").update(content).digest("hex");
        if (hash !== source.sha256) {
          warn(
            `Hash mismatch: ${source.local_path} — file changed since last recorded hash`,
          );
          hashMismatches++;
        }
        hashesChecked++;

        // Truncation detection for web-extracted mirrors (text files only —
        // never scan binary bytes such as PDFs for text markers)
        if (
          source.source_type === "web-extracted" &&
          source.local_path.endsWith(".md")
        ) {
          const text = content.toString("utf-8").toLowerCase();
          if (
            TRUNCATION_MARKERS.some((mkr) => text.includes(mkr.toLowerCase()))
          ) {
            warn(
              `Possible truncated extraction: ${source.local_path} — contains a truncation marker; consider re-fetching`,
            );
            truncationSuspects++;
          }
        }
      }
    }
  });

  if (truncationSuspects > 0) {
    warn(
      `${truncationSuspects} web-extracted file(s) may be truncated — review and re-fetch`,
    );
  }

  if (staleCount === 0) {
    ok("No stale sources detected");
  } else {
    warn(
      `${staleCount} source(s) are >${STALENESS_THRESHOLD_DAYS} days behind last_full_update`,
    );
  }

  if (hashesChecked > 0) {
    if (hashMismatches === 0) {
      ok(`${hashesChecked} SHA-256 hashes verified`);
    } else {
      warn(
        `${hashMismatches}/${hashesChecked} hash mismatch(es) — files modified since last hash`,
      );
    }
  }

  // Model-lineup cross-file consistency.
  // A flagship model launch changes the same facts in several files in
  // lockstep (see tasks/lessons.md: "A flagship model launch cascades across
  // ~7 files"). The classic half-applied failure is deprecations.md gaining a
  // new Active model while models/overview.md or api/models-overview.md still
  // lacks it (or vice versa). Assert every model listed Active in
  // deprecations.md is documented, by its API ID, in both overview files.
  const depPath = path.join(ROOT, "models/deprecations.md");
  const ovPath = path.join(ROOT, "models/overview.md");
  const apiOvPath = path.join(ROOT, "api/models-overview.md");
  if (
    fs.existsSync(depPath) &&
    fs.existsSync(ovPath) &&
    fs.existsSync(apiOvPath)
  ) {
    const dep = fs.readFileSync(depPath, "utf-8");
    const tokens = (s) =>
      new Set((s.match(/claude-[a-z0-9.-]+/gi) || []).map((x) => x.toLowerCase()));
    const ovTokens = tokens(fs.readFileSync(ovPath, "utf-8"));
    const apiTokens = tokens(fs.readFileSync(apiOvPath, "utf-8"));
    const activeIds = [];
    for (const line of dep.split("\n")) {
      const m = line.match(/^\|\s*`?(claude-[a-z0-9.-]+)`?\s*\|\s*Active\b/i);
      if (m) activeIds.push(m[1]);
    }
    let lineupGaps = 0;
    for (const id of activeIds) {
      const lid = id.toLowerCase();
      const missing = [];
      if (!ovTokens.has(lid)) missing.push("models/overview.md");
      if (!apiTokens.has(lid)) missing.push("api/models-overview.md");
      if (missing.length > 0) {
        warn(
          `Model lineup drift: ${id} is Active in models/deprecations.md but missing from ${missing.join(" and ")}`,
        );
        lineupGaps++;
      }
    }
    if (activeIds.length > 0 && lineupGaps === 0) {
      ok(`Model lineup consistent across lineup files (${activeIds.length} active IDs)`);
    }

    // Model-lifecycle staleness: a retirement date that has passed.
    // The lineup check above only asserts Active IDs appear in the overviews;
    // it cannot see a status that has gone stale because a date rolled past
    // (see tasks/lessons.md: the cascade also fires on Deprecated -> Retired
    // and Active -> Deprecated transitions, not just new-model additions —
    // caught manually on 2026-12-06 for claude-sonnet-4-5). A row whose
    // "Tentative Retirement Date" is a concrete date (not "Not sooner than
    // ...", "To be announced", or "N/A") that is now in the past, yet whose
    // state is not Retired, means the mirror is behind the live page.
    const today = new Date();
    let lifecycleStale = 0;
    for (const line of dep.split("\n")) {
      const m = line.match(
        /^\|\s*`?(claude-[a-z0-9.-]+)`?\s*\|\s*([A-Za-z]+)\s*\|[^|]*\|\s*([^|]+?)\s*\|/,
      );
      if (!m) continue;
      const [, id, state, retire] = m;
      if (/not sooner than|to be announced|n\/a/i.test(retire)) continue;
      const d = new Date(retire.trim());
      if (isNaN(d.getTime())) continue;
      if (d < today && !/retired/i.test(state)) {
        warn(
          `Model lifecycle stale: ${id} shows retirement ${retire.trim()} (past) but state is "${state}", not Retired — re-check live model-deprecations`,
        );
        lifecycleStale++;
      }
    }
    if (activeIds.length > 0 && lifecycleStale === 0) {
      ok("No model-deprecation rows past their retirement date");
    }

    // SDK CHANGELOG -> model pages (half of optimization #27).
    // The SDK CHANGELOGs are the earliest signal of a launch
    // ("add claude-opus-5-6, claude-sonnet-5-6, ..."; 2026-12-22). A model ID
    // added in a release dated within 60 days of last_full_update must be in
    // models/overview.md and models/deprecations.md, or the launch cascade
    // was skipped.
    const depTokens = tokens(dep);
    const ref = new Date(manifest.last_full_update || Date.now());
    const sdkAdded = new Map();
    for (const rel of ["sdks/python/CHANGELOG.md", "sdks/typescript/CHANGELOG.md"]) {
      const p = path.join(ROOT, rel);
      if (!fs.existsSync(p)) continue;
      let recent = false;
      for (const line of fs.readFileSync(p, "utf-8").split("\n")) {
        const h = line.match(/^##\s.*\((\d{4}-\d{2}-\d{2})\)/);
        if (h) {
          recent = (ref - new Date(h[1])) / 86400000 <= 60;
          continue;
        }
        if (!recent || !/^\*.*\badd\b/i.test(line)) continue;
        const addPart = line.split(/\bremove\b/i)[0];
        for (const id of addPart.match(/claude-[a-z0-9-]*\d[a-z0-9-]*/gi) || []) {
          sdkAdded.set(id.toLowerCase(), rel);
        }
      }
    }
    let sdkGaps = 0;
    for (const [id, rel] of sdkAdded) {
      const missing = [];
      if (!ovTokens.has(id)) missing.push("models/overview.md");
      if (!depTokens.has(id)) missing.push("models/deprecations.md");
      if (missing.length > 0) {
        warn(
          `Model launch not cascaded: ${id} added in ${rel} but missing from ${missing.join(" and ")}`,
        );
        sdkGaps++;
      }
    }
    if (sdkAdded.size > 0 && sdkGaps === 0) {
      ok(`SDK CHANGELOG model additions present in model pages (${sdkAdded.size} IDs, last 60 days)`);
    }
  }

  // github-repos index self-consistency.
  // github-repos/index.md is a generated github-api file carrying a
  // "Total public repositories: **N**" header above a table with one row per
  // repo. The header and the row count are a dual source of truth: a hand-edit
  // (adding a repo row, forgetting the total — or vice versa) silently desyncs
  // them, the same drift class as the metadata/lineup checks above. Assert the
  // stated total equals the number of table rows.
  const repoIdxPath = path.join(ROOT, "github-repos/index.md");
  if (fs.existsSync(repoIdxPath)) {
    const idx = fs.readFileSync(repoIdxPath, "utf-8");
    const totalMatch = idx.match(/Total public repositories:\s*\*\*(\d+)\*\*/);
    const rowCount = (idx.match(/^\|\s*\[[^\]]+\]\(https?:\/\//gm) || []).length;
    if (totalMatch) {
      const stated = parseInt(totalMatch[1], 10);
      if (stated !== rowCount) {
        warn(
          `github-repos/index.md total drift: header says ${stated} repositories but the table has ${rowCount} rows`,
        );
      } else {
        ok(`github-repos index total consistent with table (${rowCount} repos)`);
      }
    }
  }

  // Relocated-URL lint (added 2026-11-16).
  // anthropic.com moved its engineering blog from /engineering/<slug> to
  // /research/<slug>; every old URL now 308-redirects. Tracked source_urls
  // should point at the canonical location so discovery URL-diffing doesn't
  // treat a moved post as "new" (or miss it). Warn on any /engineering/ URL.
  const relocated = manifest.sources.filter((s) =>
    /^https?:\/\/(www\.)?anthropic\.com\/engineering\//.test(s.source_url || ""),
  );
  if (relocated.length > 0) {
    warn(
      `${relocated.length} source_url(s) use relocated anthropic.com/engineering/ paths (now 308 → /research/): ${relocated
        .map((s) => s.id)
        .slice(0, 5)
        .join(", ")}${relocated.length > 5 ? ", ..." : ""}`,
    );
  } else {
    ok("No source_urls on relocated anthropic.com/engineering/ paths");
  }
}

// ═══════════════════════════════════════════════════════════
// Layer 5: Meta-Synthesis Infrastructure
// ═══════════════════════════════════════════════════════════

function validateMetaSynthesis() {
  console.log("\n🔄 Layer 5: Meta-Synthesis Infrastructure\n");

  // Check required memory files exist
  const memoryFiles = [
    { path: "tasks/lessons.md", name: "Lessons learned" },
    { path: "tasks/update-failures.md", name: "Update failures" },
    { path: "tasks/discovery-log.md", name: "Discovery log" },
    { path: "tasks/meta-synthesis-log.md", name: "Meta-synthesis log" },
  ];

  let memoryOk = 0;
  memoryFiles.forEach((f) => {
    const filePath = path.join(ROOT, f.path);
    if (!fs.existsSync(filePath)) {
      warn(`Missing memory file: ${f.path} (${f.name})`);
    } else {
      const content = fs.readFileSync(filePath, "utf-8");
      if (content.trim().length < 10) {
        warn(`Memory file appears empty: ${f.path}`);
      } else {
        memoryOk++;
      }
    }
  });

  ok(`${memoryOk}/${memoryFiles.length} memory files present and non-empty`);

  // Staff notes: summaries only (transcripts are copyrighted), each used by the
  // combined best-practices page.
  const staffDir = path.join(ROOT, "claude-code/staff");
  const staffPage = path.join(ROOT, "docs/best-practices-from-staff.md");
  if (fs.existsSync(staffDir)) {
    const page = fs.existsSync(staffPage) ? fs.readFileSync(staffPage, "utf-8") : "";
    const notes = fs.readdirSync(staffDir).filter((f) => f.endsWith(".md"));
    let staffProblems = 0;
    for (const f of notes) {
      const text = fs.readFileSync(path.join(staffDir, f), "utf-8");
      const words = text.split(/\s+/).length;
      if (words > 2000 || /WEBVTT|\d\d:\d\d\.\d{3} -->/.test(text)) {
        error(`claude-code/staff/${f} looks like a transcript (${words} words); write a summary instead`);
        staffProblems++;
      }
      if (!page.includes(`claude-code/staff/${f}`)) {
        warn(`claude-code/staff/${f} is not linked from docs/best-practices-from-staff.md`);
        staffProblems++;
      }
    }
    if (staffProblems === 0) ok(`${notes.length} staff notes are summaries and linked from the staff best-practices page`);
  }

  // Check optimization plan exists
  const planPath = path.join(ROOT, "docs/plans/meta-analysis-optimizations.md");
  if (!fs.existsSync(planPath)) {
    warn(
      "Missing optimization plan: docs/plans/meta-analysis-optimizations.md",
    );
  } else {
    ok("Optimization plan file exists");
  }

  // Check meta-synthesis log has valid frontmatter
  const logPath = path.join(ROOT, "tasks/meta-synthesis-log.md");
  if (fs.existsSync(logPath)) {
    const content = fs.readFileSync(logPath, "utf-8");
    const frontmatter = parseFrontmatter(content);
    if (!frontmatter) {
      warn("meta-synthesis-log.md missing frontmatter");
    } else if (!frontmatter.title) {
      warn("meta-synthesis-log.md frontmatter missing title");
    } else {
      ok("meta-synthesis-log.md has valid frontmatter");
    }
  }
}

// ═══════════════════════════════════════════════════════════
// Main
// ═══════════════════════════════════════════════════════════

function main() {
  console.log("═══════════════════════════════════════════════════════════");
  console.log("  Anthropic Docs Local - Validation");
  console.log(
    isQuick ? "  (Quick mode — Layer 1 only)" : "  (Full — Layers 1-5)",
  );
  console.log("═══════════════════════════════════════════════════════════");

  // Load manifest
  if (!fs.existsSync(MANIFEST_PATH)) {
    error("manifest.json not found");
    process.exit(1);
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf-8"));
  } catch (e) {
    error(`Failed to parse manifest.json: ${e.message}`);
    process.exit(1);
  }

  // Layer 1: Schema (always runs)
  const result = validateSchema(manifest);
  if (!result) {
    console.log("\n❌ Schema validation failed — cannot continue.\n");
    process.exit(1);
  }

  if (!isQuick) {
    // Layer 2: References
    validateReferences(manifest, result.paths);

    // Layer 3: Content
    validateContent(manifest);

    // Layer 4: Integrity
    validateIntegrity(manifest);

    // Layer 5: Meta-Synthesis Infrastructure
    validateMetaSynthesis();
  }

  // Summary
  console.log("\n═══════════════════════════════════════════════════════════");
  console.log("  Summary");
  console.log("═══════════════════════════════════════════════════════════\n");

  if (errors.length === 0 && warnings.length === 0) {
    console.log("✅ All validations passed!\n");
    process.exit(0);
  }

  if (warnings.length > 0) {
    console.log(`⚠️  ${warnings.length} warning(s)\n`);
  }

  if (errors.length > 0) {
    console.log(`❌ ${errors.length} error(s)\n`);
    process.exit(1);
  }

  process.exit(0);
}

main();
