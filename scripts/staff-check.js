#!/usr/bin/env node
/**
 * staff-check.js — find interviews and threads by Anthropic staff that the repo
 * does not cover yet, and fetch their text so a note can be written.
 *
 * Usage:
 *   node scripts/staff-check.js                    # check every feed, add new items to the queue, print it
 *   node scripts/staff-check.js --thread <id>      # save an X thread to .staff-cache/
 *   node scripts/staff-check.js --transcript <url> # save a queued item's transcript to .staff-cache/
 *   node scripts/staff-check.js --dismiss <url> <reason...>  # not useful; never list it again
 *
 * An item leaves the queue when its URL is a manifest source_url, or is dismissed.
 *
 * Writes only tasks/staff-queue.json and .staff-cache/ (gitignored: transcripts are
 * copyrighted, so they are never committed). Reads only the feeds in
 * staff-watchlist.json, api.fxtwitter.com and, for YouTube captions, the paid Apify
 * API. APIFY_TOKEN goes only to api.apify.com. Spending is capped per UTC day by
 * reserving the full per-video cap before each run.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const QUEUE = path.join(ROOT, "tasks", "staff-queue.json");
const CACHE = path.join(ROOT, ".staff-cache");
const FX = "https://api.fxtwitter.com/2";
const ACTOR = "pintostudio~youtube-transcript-scraper";
const DAY = 86400000;

const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const watch = readJson(path.join(ROOT, "staff-watchlist.json"));
const manifest = readJson(path.join(ROOT, "manifest.json"));
const queue = fs.existsSync(QUEUE)
  ? readJson(QUEUE)
  : { pending: [], dismissed: {}, apify_spend: { date: "", reserved_usd: 0 } };
const saveQueue = () => fs.writeFileSync(QUEUE, JSON.stringify(queue, null, 2) + "\n");

const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

function httpsUrl(value) {
  const u = new URL(value);
  if (u.protocol !== "https:") throw new Error(`not an https URL: ${value}`);
  return u.href;
}

function curl(url, extra = [], input) {
  return execFileSync(
    "curl",
    ["-sSfL", "--proto", "=https", "--proto-redir", "=https", "--max-time", "30", ...extra, "--", httpsUrl(url)],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, input, stdio: ["pipe", "pipe", "pipe"] },
  );
}

function decode(s) {
  return (s || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}
const tag = (xml, name) => decode((xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)) || [])[1]);

const matches = (text) => {
  const t = text.toLowerCase();
  return watch.match.some((m) => t.includes(m));
};

function feedItems(feed) {
  const xml = curl(feed.url);
  const blocks = xml.split(feed.type === "youtube" ? "<entry>" : "<item>").slice(1);
  if (blocks.length === 0) throw new Error("feed has no items (format changed?)");
  const items = [];
  for (const b of blocks) {
    const title = tag(b, "title");
    const isTube = feed.type === "youtube";
    const intro = tag(b, isTube ? "media:description" : "description").slice(0, 300);
    // Every video on Anthropic's own channel is first-party; other feeds must name staff or Claude.
    if (!isTube && !matches(`${title} ${intro}`)) continue;
    const url = isTube ? `https://www.youtube.com/watch?v=${tag(b, "yt:videoId")}` : tag(b, "link");
    const transcript = (b.match(/<podcast:transcript[^>]*\burl="([^"]+)"/) || [])[1];
    items.push({
      url,
      title,
      date: new Date(tag(b, isTube ? "published" : "pubDate")).toISOString().slice(0, 10),
      feed: feed.id,
      transcript: transcript ? decode(transcript) : isTube ? "apify" : null,
    });
  }
  return items;
}

/** The profile endpoint often answers 404/500 or an empty list for a real account, so retry. */
function xTimeline(handle) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = JSON.parse(curl(`${FX}/profile/${encodeURIComponent(handle)}/statuses?count=100`));
      if (r.results && r.results.length) return r.results;
    } catch {
      // retried below
    }
    if (attempt < 3) sleep(3000);
  }
  throw new Error("X timeline unavailable after 3 tries; search the web for new threads and use --thread <id>");
}

function thread(id) {
  if (!/^\d+$/.test(id)) throw new Error(`not a post id: ${id}`);
  const r = JSON.parse(curl(`${FX}/thread/${id}`));
  if (!r.thread || !r.thread.length) throw new Error(`no thread returned for ${id}`);
  return r.thread;
}

function xItems(account) {
  const mine = xTimeline(account.handle).filter((p) => !p.reposted_by);
  const selfReplyTimes = mine
    .filter((p) => p.replying_to && p.replying_to.screen_name === account.handle)
    .map((p) => p.created_timestamp);
  const items = [];
  for (const p of mine) {
    if (p.replying_to) continue;
    // Timelines show only part of a thread, so a nearby self-reply is the cue to fetch it.
    if (!selfReplyTimes.some((t) => t >= p.created_timestamp && t - p.created_timestamp < 3600)) continue;
    const posts = thread(p.id).filter((q) => q.author.screen_name === account.handle);
    if (posts.length < 3 || !matches(posts.map((q) => q.text).join(" "))) continue;
    items.push({
      url: `https://x.com/${account.handle}/status/${p.id}`,
      title: `${account.name}: ${p.text.replace(/\s+/g, " ").slice(0, 100)}`,
      date: new Date(p.created_timestamp * 1000).toISOString().slice(0, 10),
      feed: `x-${account.handle}`,
      transcript: "thread",
    });
  }
  return items;
}

const tracked = new Set(manifest.sources.map((s) => s.source_url));
const handled = (url) => tracked.has(url) || Object.hasOwn(queue.dismissed, url);

function check() {
  const errors = [];
  const found = [];
  const cutoff = new Date(Date.now() - watch.limits.lookback_days * DAY).toISOString().slice(0, 10);
  const run = (label, fn) => {
    try {
      const items = fn().filter((i) => i.date >= cutoff);
      found.push(...items);
      console.log(`ok     ${label}: ${items.length} matching`);
    } catch (e) {
      errors.push(label);
      console.log(`ERROR  ${label}: ${String(e.stderr || e.message).trim().split("\n")[0]}`);
    }
  };
  for (const f of watch.feeds) run(f.name, () => feedItems(f));
  for (const a of watch.x_accounts) run(`X @${a.handle}`, () => xItems(a));

  const byUrl = new Map(queue.pending.map((i) => [i.url, i]));
  let added = 0;
  for (const i of found) {
    if (!byUrl.has(i.url) && !handled(i.url)) added++;
    byUrl.set(i.url, i);
  }
  queue.pending = [...byUrl.values()].filter((i) => !handled(i.url)).sort((a, b) => b.date.localeCompare(a.date));
  saveQueue();

  console.log(`\n${added} new, ${queue.pending.length} waiting (write at most ${watch.limits.notes_per_run} notes per run)`);
  for (const i of queue.pending) console.log(`${i.date}  ${i.title}\n            ${i.url}  [text: ${i.transcript || "read the page"}]`);
  if (errors.length) console.log(`\nNOT CHECKED: ${errors.join(", ")}. Say so in docs/weekly-update-summary.md.`);
}

const clock = (s) => new Date(Math.floor(s) * 1000).toISOString().slice(11, 19);

function vttToText(vtt) {
  return vtt
    .replace(/\r/g, "")
    .split("\n\n")
    .map((c) => c.match(/(\d\d:\d\d:\d\d)\.\d+ -->[^\n]*\n([\s\S]*)/))
    .filter(Boolean)
    .map((m) => `[${m[1]}] ${m[2].replace(/<[^>]+>/g, "").replace(/\n/g, " ").trim()}`)
    .join("\n");
}

function youtubeText(url) {
  const id = new URL(url).searchParams.get("v") || "";
  if (!/^[\w-]{11}$/.test(id)) throw new Error(`not a YouTube video URL: ${url}`);
  const token = process.env.APIFY_TOKEN;
  if (!token) throw new Error("APIFY_TOKEN is not set; YouTube transcript skipped. Say so in the weekly summary.");

  const { apify_usd_per_day: perDay, apify_usd_per_video: perVideo } = watch.limits;
  const today = new Date().toISOString().slice(0, 10);
  if (queue.apify_spend.date !== today) queue.apify_spend = { date: today, reserved_usd: 0 };
  const next = Math.round((queue.apify_spend.reserved_usd + perVideo) * 100) / 100;
  if (next > perDay) throw new Error(`Apify cap of $${perDay} per day reached`);
  queue.apify_spend.reserved_usd = next;
  saveQueue();

  // Token via stdin so it never appears in the process list. The later --max-time wins.
  const out = curl(
    `https://api.apify.com/v2/acts/${ACTOR}/run-sync-get-dataset-items?timeout=120&maxTotalChargeUsd=${perVideo}`,
    ["--max-time", "150", "--max-redirs", "0", "-H", "@-", "-H", "Content-Type: application/json",
      "--data", JSON.stringify({ videoUrl: `https://www.youtube.com/watch?v=${id}` })],
    `Authorization: Bearer ${token}\n`,
  );
  const lines = (JSON.parse(out)[0] || {}).data;
  if (!Array.isArray(lines) || !lines.length) throw new Error("Apify returned no captions for this video");
  return lines.map((l) => `[${clock(l.start)}] ${l.text}`).join("\n");
}

function saveText(name, text) {
  fs.mkdirSync(CACHE, { recursive: true });
  const file = path.join(CACHE, `${name.replace(/[^\w-]+/g, "-").slice(-80)}.txt`);
  fs.writeFileSync(file, text + "\n");
  console.log(`${path.relative(ROOT, file)} (${text.length} characters)`);
}

function transcript(url) {
  const item = queue.pending.find((i) => i.url === url);
  if (!item) throw new Error(`not in the queue: ${url}`);
  if (!item.transcript) throw new Error("no transcript feed for this item; read the page itself");
  if (item.transcript === "thread") return saveThread(url.split("/").pop());
  saveText(url, item.transcript === "apify" ? youtubeText(url) : vttToText(curl(item.transcript)));
}

function saveThread(id) {
  saveText(`x-${id}`, thread(id).map((p) => `@${p.author.screen_name} ${p.url}\n${p.text}`).join("\n\n"));
}

try {
  const [cmd, arg, ...rest] = process.argv.slice(2);
  if (!cmd) check();
  else if (cmd === "--thread" && arg) saveThread(arg);
  else if (cmd === "--transcript" && arg) transcript(arg);
  else if (cmd === "--dismiss" && arg && rest.length) {
    queue.dismissed[arg] = rest.join(" ");
    queue.pending = queue.pending.filter((i) => i.url !== arg);
    saveQueue();
  } else throw new Error("usage: staff-check.js [--thread <id> | --transcript <url> | --dismiss <url> <reason>]");
} catch (e) {
  console.error(String(e.stderr || e.message).trim());
  process.exit(1);
}
