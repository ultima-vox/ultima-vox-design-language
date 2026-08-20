/*
 * Ultima Vox Design Language
 * Checks that every relative link in Markdown resolves to a real file.
 * External links and bare anchors are ignored.
 */

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build"]);
const LINK = /\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

function markdownFiles(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      found.push(...markdownFiles(join(dir, entry.name)));
    } else if (entry.name.endsWith(".md")) {
      found.push(join(dir, entry.name));
    }
  }
  return found;
}

let broken = 0;
let checked = 0;

for (const file of markdownFiles(process.cwd())) {
  const body = readFileSync(file, "utf8");
  for (const [, target] of body.matchAll(LINK)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#")) continue;
    const path = target.split("#")[0];
    if (!path) continue;
    checked += 1;
    const full = resolve(dirname(file), path);
    if (!existsSync(full) || !statSync(full)) {
      console.error(`Broken link  ${file}  ->  ${target}`);
      broken += 1;
    }
  }
}

console.log(`Checked ${checked} relative links, ${broken} broken.`);
process.exit(broken === 0 ? 0 : 1);
