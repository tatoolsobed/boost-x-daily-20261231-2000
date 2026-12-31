// Entry program for the make.fun boost-x-daily bounty of 31 December 2026.
//
// The grader runs this file with the repository mounted read-only. It reads
// POSTS.json from MAKEFUN_BOT_DIR (default /bot), checks that the file lists
// between one and four distinct X post addresses, and copies the file exactly
// as it stands into MAKEFUN_OUTPUT_DIR (default /output). Nothing is scored
// from what this program writes; the copy simply has to arrive unchanged.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POST_ADDRESS = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/([0-9]+)$/;

function fail(message: string): never {
  throw new Error(message);
}

function checkPosts(raw: Buffer): void {
  if (raw.length === 0 || raw.toString("utf8").trim().length === 0) {
    fail("POSTS.json is empty");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("POSTS.json must hold a JSON object");
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must carry a "posts" list');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
  }

  const seenIds = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== "string") {
      fail("every entry in POSTS.json must be a string address");
    }
    const match = POST_ADDRESS.exec(entry);
    if (match === null) {
      fail(`not a valid X post address: ${entry}`);
    }
    const statusId = match[1];
    if (seenIds.has(statusId)) {
      fail(`duplicate status id in POSTS.json: ${statusId}`);
    }
    seenIds.add(statusId);
  }
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const sourcePath = join(botDir, "POSTS.json");

  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    fail(`could not read ${sourcePath}: ${detail}`);
  }

  checkPosts(raw);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
}

try {
  main();
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`main.ts: ${detail}`);
  process.exit(1);
}
