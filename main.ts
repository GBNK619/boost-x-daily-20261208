// Boost make.fun's newest posts on X, entry program (Node 22, standard library
// only). It copies POSTS.json from the repository root into the output
// directory and exits 0, and that is all it has to do. The entry itself is the
// posts on X: up to 4 posts of your own, each one quoting a different post of
// @makefunai from the floor post on, all from one public account, each one
// carrying make.fun or @makefunai and the play code in words of its own, with
// the same account liking each make.fun post it answers. The house reads
// POSTS.json from the repository and the counts from X, so nothing this program
// writes is scored.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`POSTS.json check failed: ${message}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const target = join(OUTPUT_DIR, 'POSTS.json');
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), target);
} catch (err) {
  console.error(`Could not copy POSTS.json out of ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Read the copy back and confirm it holds a usable list before exiting 0.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(target, 'utf8'));
} catch (err) {
  fail(`the copied file is not valid JSON (${(err as Error).message})`);
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('expected an object shaped {"posts": [...]}');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 post addresses, found ${posts.length}`);
}
for (const item of posts) {
  if (typeof item !== 'string' || item.trim().length === 0) {
    fail('every item of "posts" must be a non-empty post address string');
  }
}
