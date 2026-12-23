// boost-makefun-x-20261222
//
// Reads POSTS.json, validates that it lists 1-4 unique X post URLs,
// and writes a normalized copy to the output directory.
//
// Input : $MAKEFUN_BOT_DIR/POSTS.json    (default: current directory)
// Output: $MAKEFUN_OUTPUT_DIR/POSTS.json (default: ./out)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const MIN_POSTS = 1;
const MAX_POSTS = 4;

// https://x.com/<handle>/status/<numeric id>
// Handles are 1-15 chars of letters, digits, or underscores.
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function loadPosts(path: string): string[] {
  let raw: string;
  try {
    // Strip a UTF-8 BOM if present; JSON.parse rejects it otherwise.
    raw = readFileSync(path, "utf8").replace(/^\uFEFF/, "");
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    fail(`cannot read input file ${path}: ${reason}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw!);
  } catch {
    fail(`input is not valid JSON: ${path}`);
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail('input must be a JSON object like {"posts": [...]}');
  }

  const posts = (data as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array of X post URLs');
  }
  if (posts.length < MIN_POSTS || posts.length > MAX_POSTS) {
    fail(`"posts" must contain ${MIN_POSTS}-${MAX_POSTS} URLs, got ${posts.length}`);
  }

  const seen = new Set<string>();
  for (const [index, post] of posts.entries()) {
    if (typeof post !== "string" || !POST_URL.test(post)) {
      fail(
        `posts[${index}] is not a valid X post URL ` +
          `(expected https://x.com/<handle>/status/<id>): ${JSON.stringify(post)}`,
      );
    }
    if (seen.has(post)) {
      fail(`duplicate post URL: ${post}`);
    }
    seen.add(post);
  }

  return posts as string[];
}

function main(): void {
  const inputDir = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "out");

  const posts = loadPosts(join(inputDir, "POSTS.json"));

  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "POSTS.json");
  writeFileSync(outputPath, JSON.stringify({ posts }, null, 2) + "\n", "utf8");

  console.log(`ok: wrote ${posts.length} post URL(s) to ${outputPath}`);
}

main();
