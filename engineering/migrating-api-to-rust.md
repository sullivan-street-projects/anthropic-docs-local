---
title: "Migrating our Messages API to Rust"
source_url: "https://www.anthropic.com/research/migrating-api-to-rust"
source_type: "web-extracted"
fetched_at: "2026-12-06T00:00:00Z"
category: "engineering"
---

# Migrating our Messages API to Rust

- **Team:** Engineering
- **Published:** November 25, 2026

Anthropic migrated its Messages API from Python to Rust after API traffic grew roughly 1,800x from early 2024 to fall 2026. A partial Rust rewrite cut API CPU by about 8–10% but added cross-language overhead, so the team did a full rewrite.

Claude wrote a first version of the core request path in about a week; verification was the hard part. The team used the production Messages API as the oracle and shadowed traffic against the Rust version. Auditing the roughly 700 existing integration tests revealed more than 100 weakened assertions. In April the Rust API passed about 98% of its tests but only about a quarter of production inputs matched; input match rose to 99.6% by August.

Agents worked in inner, outer, and memory loops, with engineers reviewing fixes before they shipped. The result: about **70% less CPU per request** and about a **20% drop in median time to first token**. Public traffic moved to Rust in September 2026.
