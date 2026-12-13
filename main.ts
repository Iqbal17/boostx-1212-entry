// boostx-1212-entry — entry program for the make.fun Boost X bounty
// (boost-x-daily-20261212-2000).
//
// The entry itself is the list of X post addresses in POSTS.json at the
// repository root. This program's only job is to validate that list and
// write a canonical copy of it into the output directory, byte for byte
// the same on every run. It uses nothing outside the Node standard
// library and never touches the network.
//
// Phase 1 of this entry ships an empty list while the posts are being
// made, so an empty "posts" array is valid here; the final submission
// names between one and four posts.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// One post address as X shows it: x.com or twitter.com (an optional www.
// or mobile. prefix), then /<handle>/status/<digits> — or the handle-less
// /i/web/status/<digits> form — with an optional query string or fragment
// that carries no meaning for the entry. Group 2 is the post id either way.
const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:([A-Za-z0-9_]{1,15})\/status|i\/web\/status)\/(\d+)(?:[?#].*)?$/;

// The repository root the harness mounted: MAKEFUN_BOT_DIR when set,
// otherwise /bot, falling back to the working directory for local runs.
function botDir(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv) return resolve(fromEnv);
  if (existsSync("/bot")) return "/bot";
  return process.cwd();
}

// Where the canonical copy goes: MAKEFUN_OUTPUT_DIR when set, otherwise
// /output.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return resolve(fromEnv);
  return "/output";
}

function fail(message: string): never {
  console.error(`boostx-1212-entry: ${message}`);
  process.exit(1);
}

// Read and check POSTS.json, returning the post addresses trimmed and in
// the order the file lists them.
function readPosts(dir: string): string[] {
  const file = join(dir, "POSTS.json");
  let raw: string;
  try {
    raw = readFileSync(file, "utf8");
  } catch {
    fail(`cannot read ${file}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail('POSTS.json must be an object like {"posts": [...]}');
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must hold a "posts" array');
  }
  if (posts.length > 4) {
    fail(`POSTS.json names ${posts.length} posts; at most 4 are allowed`);
  }

  const cleaned: string[] = [];
  const seenIds = new Set<string>();
  for (const item of posts) {
    if (typeof item !== "string") {
      fail("every entry in \"posts\" must be a string address");
    }
    const address = item.trim();
    const match = POST_URL.exec(address);
    if (!match) {
      fail(`not an X post address: ${address}`);
    }
    // The same post named twice — in any form of its address — would
    // waste one of the four slots, so refuse it here rather than later.
    const id = match[2];
    if (seenIds.has(id)) {
      fail(`post ${id} is named more than once`);
    }
    seenIds.add(id);
    cleaned.push(address);
  }
  return cleaned;
}

function main(): void {
  const posts = readPosts(botDir());

  // Canonical form: fixed key order, two-space indent, one trailing
  // newline — identical bytes on both of the harness's runs.
  const canonical = JSON.stringify({ posts }, null, 2) + "\n";

  const out = outputDir();
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "POSTS.json"), canonical, "utf8");

  console.log(
    posts.length === 0
      ? "boostx-1212-entry: POSTS.json is valid (phase 1, no posts yet)"
      : `boostx-1212-entry: POSTS.json is valid (${posts.length} post(s))`,
  );
}

main();
