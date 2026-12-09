// Boost-X entry program (Node 22 or later, standard library only).
//
// The entry itself is the four X quote-posts listed in POSTS.json: each one
// quotes a different @makefunai post, from the one public account @iPu_Dong,
// carries @makefunai and the play code in its own words, and the account
// liked each @makefunai post it answers. This program checks POSTS.json,
// then copies it to the grader's output directory and exits 0. Nothing it
// writes is scored.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");

// A post address is https://x.com/<handle>/status/<id> (twitter.com passes
// too). The house reads each address from X, so a malformed one fails the
// entry before it is scored: refuse to copy a list that cannot be read.
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`POSTS.json is not a valid entry list: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(postsPath, "utf8");
} catch (error) {
  fail(`could not read ${postsPath}: ${(error as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (error) {
  fail(`not valid JSON: ${(error as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("the top level must be an object with a \"posts\" list");
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("\"posts\" must be a list of post addresses");
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must hold 1 to 4 addresses, found ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== "string" || !POST_URL.test(post)) {
    fail(`not a post address: ${JSON.stringify(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(
    `Could not copy POSTS.json from ${botDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
