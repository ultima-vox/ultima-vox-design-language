/*
 * Ultima Vox Design Language
 * Enforces the architectural boundaries that decisions already made.
 *
 * ADR-010, token boundary:
 *   Reference tokens live in palette.css and mean nothing on their own.
 *   Semantic tokens live in tokens.css and are what themes reassign.
 *   Everything else uses semantic tokens only, so switching a theme never
 *   has to touch an element, a pattern or a template.
 *
 * ADR-011, structure boundary:
 *   A Pattern owns how a region looks. A Template owns what a page is for.
 *   A template that restyles a pattern or an element has taken something
 *   that was not its to take.
 *
 * ADR-012, verification coverage:
 *   A template with no example page is verified by nothing. The render check
 *   only sees what examples/ puts on screen.
 */

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = "packages/css";
const path = (...parts) => join(...parts).replaceAll("\\", "/");

const PALETTE = path(ROOT, "foundation", "palette.css");
const TOKENS = path(ROOT, "foundation", "tokens.css");
const TEMPLATES = path(ROOT, "templates");

const REFERENCE_TOKEN = /var\(\s*(--(?:gray|brand|green|amber|red|blue)-\d+)\s*\)/g;
const LITERAL_COLOUR = /(#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\()/gi;
const CLASS = /\.(-?[a-z][a-z0-9-]*)/g;

/*
 * Prose rhythm inside an article is a property of running text, not of the
 * interface around it. ADR-011 names this as the single exception.
 */
const PROSE_SCOPE = ".article-body";

function cssFiles(directory) {
  const found = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path(directory, entry.name);
    if (entry.isDirectory()) found.push(...cssFiles(entryPath));
    else if (entry.name.endsWith(".css")) found.push(entryPath);
  }
  return found;
}

function classesDefinedIn(directories) {
  const defined = new Set();
  for (const directory of directories) {
    for (const file of cssFiles(path(ROOT, directory))) {
      for (const [, name] of readFileSync(file, "utf8").matchAll(CLASS)) defined.add(name);
    }
  }
  return defined;
}

function withoutComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

const files = cssFiles(ROOT);
const ownedByPatternsAndElements = classesDefinedIn(["elements", "patterns"]);
const problems = [];

for (const file of files) {
  const source = withoutComments(readFileSync(file, "utf8"));

  if (file !== PALETTE && file !== TOKENS) {
    for (const [, token] of source.matchAll(REFERENCE_TOKEN)) {
      problems.push(`${file}  uses reference token ${token}, use a semantic token`);
    }

    for (const [, literal] of source.matchAll(LITERAL_COLOUR)) {
      problems.push(`${file}  hardcodes the colour ${literal.trim()}, use a token`);
    }
  }

  if (!file.startsWith(TEMPLATES)) continue;

  for (const [, , selector] of source.matchAll(/(^|\})([^{}]+)\{/g)) {
    const text = selector.trim();
    if (text.startsWith("@") || text.includes(PROSE_SCOPE)) continue;

    for (const [, name] of text.matchAll(CLASS)) {
      if (ownedByPatternsAndElements.has(name)) {
        problems.push(`${file}  template restyles .${name}, which belongs to a pattern or element`);
      }
    }
  }
}

/*
 * Every template must appear in an example page, or the render check in
 * ADR-012 has nothing to render it in.
 */
const examples = readdirSync("examples")
  .filter((name) => name.endsWith(".html"))
  .map((name) => readFileSync(join("examples", name), "utf8"))
  .join("\n");

for (const file of cssFiles(TEMPLATES)) {
  const name = file.split("/").pop().replace(".css", "");
  if (!new RegExp(`class="[^"]*\\b${name}\\b`).test(examples)) {
    problems.push(`${file}  template "${name}" appears in no example page, so nothing renders it`);
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  console.error(`\n${problems.length} architectural violations.`);
  process.exit(1);
}

console.log(`Architecture holds across ${files.length} CSS files.`);
