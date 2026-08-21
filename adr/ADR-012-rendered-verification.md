# ADR-012 — Rendered Verification

**Status:** Accepted
**Date:** 2026-08-21
**Version:** 0.5.0 Theming

## Context

ADR-003 says automation appears after repeated practical pain, and the toolchain has honoured it: no build step, no compiler, no token pipeline. Static checks were added only when a rule already existed in prose and kept being broken.

By v0.5 the repository could prove a great deal without opening a browser. Stylelint enforced the naming rules. `check-architecture.mjs` enforced the token tiers and the template boundary. `check-contrast.mjs` verified 58 colour pairs in both themes.

Every one of those passed on a page with real defects in it.

The first render of `examples/index.html` found:

- status chips failing contrast, because a state colour that passes on the page does not pass on a tint of itself, and no pair described the tint;
- typography utilities keeping their normal colour inside an inverted footer, which is dark text on a dark surface in one theme and light on light in the other;
- a neutral action painting itself with the page colour inside an inverted scope;
- the header hiding its navigation below 900px behind a toggle the pattern never wired to anything, and then hiding the toggle itself below 640px, leaving a phone with no navigation at all;
- a horizontal overflow of 744px in a 390px viewport, caused by two patterns that are each correct alone: `form-actions` becomes a column at that width, and `contact-actions` set `flex: 1 1 100%` on the same children, where a 100% basis means height.

None of these are visible to a linter. The last one is not visible to a human reviewer either, unless that human opens the page at 390 pixels.

That is the repeated practical pain ADR-003 asked for.

## Decision

UVDL adds a browser to its development toolchain, for verification only.

`scripts/verify-pages.mjs` opens every example page in Chromium, at two viewports, in both colour schemes, and checks three things:

1. **Accessibility in context**, with axe-core against WCAG 2.2 A and AA. In context is the point: `check-contrast.mjs` verifies pairs that the token model declares, while axe sees the pairs that actually met on screen.
2. **Horizontal overflow.** A page wider than its viewport is always a defect and is invisible to both a linter and axe.
3. **Interaction that navigation depends on.** The mobile menu is opened, and the navigation must become visible. A toggle that reveals nothing is a page with no navigation.

It also writes screenshots, which CI keeps as artifacts.

## Scope Limit

This is verification, not a build step. It produces nothing that ships.

Deliberately excluded:

- visual regression baselines. Pixel diffs fail on font rendering and on every intentional change, and the review cost lands on whoever did not cause it;
- a test framework. The script is 130 lines and prints what failed;
- browsers beyond Chromium. Engine-specific rendering bugs are a real category, but not one this project has evidence of yet.

`npm run lint` stays browser-free, so a contributor changing a document does not download a browser.

## Consequences

### Positive

- Defects that only exist once markup and CSS are combined are now caught before merge.
- Contrast is checked twice, from two directions: the token model declares pairs, the browser reports what rendered.
- The accessibility baseline in `CONTRIBUTING.md` becomes enforceable rather than aspirational.
- Screenshots make a visual change reviewable without checking out the branch.

### Negative

- A browser download, roughly 150MB, for anyone running `npm run verify` or CI.
- The checks only cover pages that exist in `examples/`. A pattern used in no example is verified by nothing.
- axe-core catches a known subset of accessibility defects. A clean run is not a claim of accessibility.

## Relationship to ADR-003

ADR-003 governs what UVDL builds. This decision governs how UVDL checks what it wrote by hand. The CSS is still authored manually, still ships unprocessed, and `index.css` is still a file a person edits.
