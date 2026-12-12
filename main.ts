// Round two of the make.fun Boost X bounty, entered 12 December 2026.
// POSTS.json grows by one quote post every hour; this program checks
// the list each time and prints the same summary for the same list.

import { readFileSync } from "node:fs";

const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function readPosts(): string[] {
  const path = new URL("./POSTS.json", import.meta.url);
  const data = JSON.parse(readFileSync(path, "utf8")) as { posts?: unknown };
  if (!Array.isArray(data.posts)) {
    throw new Error("POSTS.json needs a posts array");
  }
  return data.posts.map((post) => String(post));
}

function validate(posts: string[]): string {
  if (posts.length === 0 || posts.length > 4) {
    throw new Error(`need between 1 and 4 posts, got ${posts.length}`);
  }
  let account = "";
  const ids = new Set<string>();
  for (const post of posts) {
    const match = POST_URL.exec(post);
    if (!match) throw new Error(`bad post address: ${post}`);
    if (account === "") account = match[1];
    if (match[1] !== account) throw new Error("posts span two accounts");
    if (ids.has(match[2])) throw new Error(`repeated post id ${match[2]}`);
    ids.add(match[2]);
  }
  return account;
}

const posts = readPosts();
const account = validate(posts);
const remaining = 4 - posts.length;
console.log(`boost-x round two: ${posts.length} post(s) by @${account}`);
for (const post of posts) console.log(`- ${post}`);
console.log(
  remaining === 0
    ? "the list is complete: all four hourly posts are in"
    : `${remaining} hourly post(s) still to come today`,
);
