/*
 * Ultima Vox Design Language
 * Enforces the token boundary from ADR-010.
 *
 * Reference tokens live in palette.css and mean nothing on their own.
 * Semantic tokens live in tokens.css and are what themes reassign.
 * Everything else may use semantic tokens only, so that switching a theme
 * never has to touch an element or a pattern.
 */

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = "packages/css";
const PALETTE = join(ROOT, "foundation", "palette.css").replaceAll("\\", "/");
const TOKENS = join(ROOT, "foundation", "tokens.css").replaceAll("\\", "/");

const REFERENCE_TOKEN = /var\(\s*(--(?:gray|brand|green|amber|red|blue)-\d+)\s*\)/g;
const LITERAL_COLOUR = /(#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\()/gi;

function cssFiles(directory) {
  const found = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name).replaceAll("\\", "/");
    if (entry.isDirectory()) found.push(...cssFiles(path));
    else if (entry.name.endsWith(".css")) found.push(path);
  }
  return found;
}

const problems = [];

for (const file of cssFiles(ROOT)) {
  const lines = readFileSync(file, "utf8").split("\n");

  lines.forEach((line, index) => {
    const position = `${file}:${index + 1}`;
    const trimmed = line.trim();
    if (trimmed.startsWith("*") || trimmed.startsWith("/*")) return;
    const code = line.split("/*")[0];

    if (file === PALETTE || file === TOKENS) return;

    for (const [, token] of code.matchAll(REFERENCE_TOKEN)) {
      problems.push(`${position}  uses reference token ${token}, use a semantic token`);
    }

    for (const [, literal] of code.matchAll(LITERAL_COLOUR)) {
      problems.push(`${position}  hardcodes the colour ${literal.trim()}, use a token`);
    }
  });
}

if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  console.error(`\n${problems.length} token boundary violations.`);
  process.exit(1);
}

console.log(`Token boundary holds across ${cssFiles(ROOT).length} CSS files.`);
