/*
 * Ultima Vox Design Language
 * Renders the example pages and checks what static analysis cannot see.
 *
 * Two things a linter will never catch: an accessibility defect that only
 * exists once markup and CSS are combined, and a layout that is simply wrong
 * on screen. This script opens both example pages in a real browser, at two
 * viewports, in both colour schemes, runs axe-core, and writes screenshots.
 *
 *   node scripts/verify-pages.mjs             check, and write screenshots
 *   node scripts/verify-pages.mjs --no-shots  check only
 *
 * Screenshots land in .artifacts/ and are not committed. CI uploads them.
 */

import { mkdirSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const PAGES = [
  "examples/index.html",
  "examples/listing.html",
  "examples/detail.html",
  "examples/article.html"
];

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1280, height: 900 }
];

const THEMES = ["light", "dark"];

/*
 * WCAG 2.2 AA is the baseline in CONTRIBUTING.md, so that is what is checked.
 * best-practice rules are advisory and do not fail the build.
 */
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const OUTPUT = ".artifacts";
const writeShots = !process.argv.includes("--no-shots");

if (writeShots) {
  rmSync(OUTPUT, { recursive: true, force: true });
  mkdirSync(OUTPUT, { recursive: true });
}

const browser = await chromium.launch();
const failures = [];
let checks = 0;

async function audit(tab, page, theme, viewport) {
  const results = await new AxeBuilder({ page: tab }).withTags(TAGS).analyze();

  for (const violation of results.violations) {
    failures.push({
      page,
      theme,
      viewport,
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.map((node) => node.target.join(" ")).slice(0, 3)
    });
  }
}

for (const page of PAGES) {
  const url = pathToFileURL(resolve(page)).href;
  const label = page.split("/").pop().replace(".html", "");

  for (const theme of THEMES) {
    const context = await browser.newContext({ colorScheme: theme });
    const tab = await context.newPage();

    await tab.goto(url, { waitUntil: "load" });

    for (const viewport of VIEWPORTS) {
      await tab.setViewportSize({ width: viewport.width, height: viewport.height });
      await tab.waitForTimeout(120);
      checks += 1;

      if (writeShots) {
        await tab.screenshot({
          path: `${OUTPUT}/${label}-${theme}-${viewport.name}.png`,
          fullPage: viewport.name === "desktop"
        });
      }

      /*
       * Nothing may push the page sideways. A horizontal scrollbar on a phone
       * is always a defect, and it is invisible to both a linter and axe.
       */
      const overflow = await tab.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        view: document.documentElement.clientWidth
      }));

      if (overflow.scroll > overflow.view + 1) {
        failures.push({
          page: label,
          theme,
          viewport: viewport.name,
          id: "horizontal-overflow",
          impact: "serious",
          help: `The page is ${overflow.scroll}px wide in a ${overflow.view}px viewport`,
          nodes: []
        });
      }

      await audit(tab, label, theme, viewport.name);

      /*
       * Below the breakpoint the header hides its navigation behind a toggle.
       * A menu that never opens is a page with no navigation at all, and no
       * static check can tell the difference.
       */
      if (viewport.name === "mobile") {
        const toggle = tab.locator("[data-menu-toggle]").first();

        if ((await toggle.count()) > 0) {
          const menu = tab.locator("#primary-navigation").first();

          await toggle.click();

          if (!(await menu.isVisible())) {
            failures.push({
              page: label,
              theme,
              viewport: "mobile menu",
              id: "menu-does-not-open",
              impact: "critical",
              help: "The header toggle did not reveal the primary navigation",
              nodes: ["[data-menu-toggle]"]
            });
          }

          if (writeShots) {
            await tab.screenshot({ path: `${OUTPUT}/${label}-${theme}-mobile-menu.png` });
          }

          await audit(tab, label, theme, "mobile menu");
          await toggle.click();
        }
      }
    }

    await context.close();
  }
}

await browser.close();

for (const failure of failures) {
  console.error(
    `${failure.page} / ${failure.theme} / ${failure.viewport}  [${failure.impact}] ${failure.id}: ${failure.help}`
  );
  for (const node of failure.nodes) console.error(`    ${node}`);
}

console.log(
  `\n${checks} renders checked across ${PAGES.length} pages, ${THEMES.length} themes and ${VIEWPORTS.length} viewports, ${failures.length} accessibility violations.`
);

if (writeShots) console.log(`Screenshots in ${OUTPUT}/`);

process.exit(failures.length === 0 ? 0 : 1);
