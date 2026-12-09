// Boost-X entry program (Node 22 or later, standard library only).
//
// The entry itself is the four X quote-posts listed in POSTS.json: each one
// quotes a different @makefunai post, from the one public account @iPu_Dong,
// carries @makefunai and the play code in its own words, and the account
// liked each @makefunai post it answers. This program only copies POSTS.json
// to the grader's output directory and exits 0. Nothing it writes is scored.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(
    `Could not copy POSTS.json from ${botDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
