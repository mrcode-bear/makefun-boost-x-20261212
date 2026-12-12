// Boost X round 2 entry program (Node 22, standard library only).
// The entry itself is the list of X post addresses in POSTS.json.
// This program validates that list, then writes it unchanged to the
// output directory so the grader can read it back.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(repoDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw);

if (!Array.isArray(parsed.posts)) {
  console.error('POSTS.json must hold a "posts" list');
  process.exit(1);
}

if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts');
  process.exit(1);
}

const seen = new Set();
let account = null;

for (const post of parsed.posts) {
  const match =
    typeof post === 'string'
      ? post.match(/^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/)
      : null;
  if (!match) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
  if (account === null) account = match[1];
  if (match[1] !== account) {
    console.error('all posts must come from one X account');
    process.exit(1);
  }
  if (seen.has(post)) {
    console.error(`duplicate post address: ${post}`);
    process.exit(1);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`Boost X round 2: ${parsed.posts.length} post(s) from @${account}`);
