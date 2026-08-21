/*
 * Ultima Vox Design Language
 * Verifies the contrast of every semantic colour pair, in every theme.
 *
 * The pairs below are the ones the language actually puts on screen. A pair
 * that is not listed here is not verified, so adding a semantic colour token
 * means adding its pair.
 *
 * Thresholds follow WCAG 2.2:
 *   4.5  body text
 *   3.0  large text, UI boundaries, focus indicators, meaningful graphics
 */

import { readFileSync } from "node:fs";

const SOURCES = ["packages/css/foundation/palette.css", "packages/css/foundation/tokens.css"];

const THEMES = ["light", "dark"];

/* [foreground, background, minimum ratio, what it is] */
const PAIRS = [
  ["--text-primary", "--surface-page", 4.5, "body text on the page"],
  ["--text-primary", "--surface-muted", 4.5, "body text on a muted surface"],
  ["--text-primary", "--surface-elevated", 4.5, "body text on an elevated surface"],
  ["--text-secondary", "--surface-page", 4.5, "secondary text"],
  ["--text-secondary", "--surface-muted", 4.5, "secondary text on a muted surface"],
  ["--text-muted", "--surface-page", 4.5, "muted text"],
  ["--text-muted", "--surface-muted", 4.5, "muted text on a muted surface"],
  ["--text-muted", "--surface-elevated", 4.5, "muted text on an elevated surface"],
  ["--text-inverse", "--surface-inverse", 4.5, "text on an inverted surface"],
  ["--action-primary-text", "--action-primary-bg", 4.5, "primary action label"],
  ["--action-primary-text", "--action-primary-hover", 4.5, "primary action label, hovered"],
  ["--action-secondary-text", "--action-secondary-bg", 4.5, "secondary action label"],
  ["--success", "--surface-page", 4.5, "success text"],
  ["--warning", "--surface-page", 4.5, "warning text"],
  ["--danger", "--surface-page", 4.5, "danger text"],
  ["--info", "--surface-page", 4.5, "info text"],
  ["--success", "--surface-muted", 4.5, "success text on a muted surface"],
  ["--danger", "--surface-muted", 4.5, "danger text on a muted surface"],
  ["--text-inverse-secondary", "--surface-inverse", 4.5, "secondary text on an inverted surface"],
  ["--text-inverse-muted", "--surface-inverse", 4.5, "muted text on an inverted surface"],
  ["--success-text", "--success-surface", 4.5, "success status chip"],
  ["--warning-text", "--warning-surface", 4.5, "warning status chip"],
  ["--danger-text", "--danger-surface", 4.5, "danger status chip"],
  ["--info-text", "--info-surface", 4.5, "info status chip"],
  ["--text-secondary", "--surface-muted", 4.5, "status chip, neutral"],
  ["--border-strong", "--surface-page", 3, "interactive boundary"],
  ["--border-inverse", "--surface-inverse", 3, "boundary on an inverted surface"],
  ["--info", "--surface-page", 3, "focus indicator"],
  ["--action-primary-bg", "--surface-page", 3, "primary action against the page"]
];

function rootDeclarations(css) {
  const found = {};
  for (const [, body] of css.matchAll(/:root\s*\{([\s\S]*?)\n\}/g)) {
    for (const [, name, value] of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      found[name] = value.trim();
    }
  }
  return found;
}

/* Splits "a, b" on top-level commas only, so nested var() survives. */
function splitArguments(input) {
  const parts = [];
  let depth = 0;
  let current = "";
  for (const character of input) {
    if (character === "(") depth += 1;
    if (character === ")") depth -= 1;
    if (character === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
      continue;
    }
    current += character;
  }
  parts.push(current.trim());
  return parts;
}

function resolve(name, theme, tokens, seen = new Set()) {
  if (seen.has(name)) throw new Error(`Circular token reference at ${name}`);
  seen.add(name);

  const declared = tokens[name];
  if (declared === undefined) throw new Error(`Token ${name} is not defined`);

  let value = declared;

  const themed = value.match(/^light-dark\(([\s\S]+)\)$/);
  if (themed) {
    const [light, dark] = splitArguments(themed[1]);
    value = theme === "dark" ? dark : light;
  }

  const reference = value.match(/^var\(\s*(--[a-z0-9-]+)\s*\)$/);
  return reference ? resolve(reference[1], theme, tokens, seen) : value;
}

function channels(hex) {
  const clean = hex.trim().replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((character) => character + character)
          .join("")
      : clean;
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`Not a plain hex colour: ${hex}`);
  return [0, 2, 4].map((index) => parseInt(full.slice(index, index + 2), 16) / 255);
}

function luminance(hex) {
  const [r, g, b] = channels(hex).map((channel) =>
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  const [lighter, darker] = first > second ? [first, second] : [second, first];
  return (lighter + 0.05) / (darker + 0.05);
}

const tokens = rootDeclarations(SOURCES.map((path) => readFileSync(path, "utf8")).join("\n"));

let failed = 0;

for (const theme of THEMES) {
  console.log(`\n${theme}`);

  for (const [foreground, background, minimum, description] of PAIRS) {
    const value = ratio(resolve(foreground, theme, tokens), resolve(background, theme, tokens));
    const rounded = Math.round(value * 100) / 100;
    const ok = rounded >= minimum;
    if (!ok) failed += 1;
    console.log(
      `  ${ok ? "pass" : "FAIL"}  ${rounded.toFixed(2).padStart(5)} : 1   needs ${minimum.toFixed(1)}   ${description}`
    );
  }
}

console.log(
  `\n${PAIRS.length * THEMES.length} pairs checked across ${THEMES.length} themes, ${failed} below threshold.`
);

process.exit(failed === 0 ? 0 : 1);
