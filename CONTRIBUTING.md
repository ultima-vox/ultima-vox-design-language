# Contributing to UVDL

UVDL is a language before it is a codebase. Decisions carry more weight than code, so the process protects decisions first.

Read [GOVERNANCE.md](GOVERNANCE.md), [ADR_PROCESS.md](ADR_PROCESS.md) and [RFC_PROCESS.md](RFC_PROCESS.md) before a first contribution.

## Which Route Does My Change Need?

| Change                                      | Route                                                                                     |
| ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Typo, clarification, broken link            | Pull request                                                                              |
| Bug in existing CSS, no API change          | Pull request                                                                              |
| New pattern built from existing elements    | Pull request                                                                              |
| New element                                 | ADR, satisfying every criterion in [ADR-008](adr/ADR-008-element-acceptance-criteria.md)  |
| New template                                | ADR, satisfying every criterion in [ADR-011](adr/ADR-011-template-acceptance-criteria.md) |
| Token model, naming, or architecture change | ADR                                                                                       |
| Renaming or removing a public class         | ADR, plus a migration note                                                                |
| Large or speculative direction              | RFC first, ADR after                                                                      |

An ADR records a decision already made and its reasoning. An RFC opens a question that is still open. When unsure, open an RFC.

Code merged without the decision behind it is technical debt in a language project, even when the code is correct.

## Setup

```bash
npm install
npm run lint
```

No build step. `packages/css/index.css` is hand-written, per [ADR-003](adr/ADR-003-manual-css-before-builder.md).

To see changes, open `examples/index.html` in a browser.

## Checks

```bash
npm run verify         # render both example pages in Chromium: axe, overflow, mobile menu
npm run lint:css       # stylelint, enforces the naming rules in ADR-004
npm run lint:format    # prettier
npm run lint:links     # relative Markdown links resolve
npm run lint:architecture  # token tiers hold, and no template restyles a pattern
npm run lint:contrast  # every colour pair meets WCAG 2.2 AA, in both themes
npm run fix            # auto-fix what is fixable
```

CI runs all of these on every pull request.

`npm run verify` needs a browser: `npx playwright install chromium` once. `npm run lint` stays browser-free, so a documentation change does not need one. Any visual change must pass `npm run verify` ([ADR-012](adr/ADR-012-rendered-verification.md)).

## CSS Rules

These are enforced by review, and where possible by stylelint.

- No `@import` in any file except `index.css` ([ADR-009](adr/ADR-009-cascade-layers.md)).
- Every new file is imported into the correct layer in `index.css`.
- No `!important`, except the reduced-motion escape hatch in `foundation/base.css`.
- No brand prefix on tokens or classes ([ADR-004](adr/ADR-004-readable-token-naming.md)).
- No business-domain names in Core. `surface-card` belongs to UVDL, `service-card` belongs to a project.
- Elements own appearance and state. Patterns own layout, spacing and responsive behaviour, and must not restate element responsibilities.
- Templates own page-level structure only. A selector such as `.listing .action` restyles a pattern from a template and fails `npm run lint:architecture` ([ADR-011](adr/ADR-011-template-acceptance-criteria.md)). The one exception is prose inside `article-body`.
- A layout that moves a region at a breakpoint must not change DOM order. Reading order and tab order stay put.
- Foundation depends on nothing. Elements may use foundation tokens. Patterns may use both.
- Use logical properties (`padding-block`, `margin-inline`) so the language works right-to-left.
- Colour comes from a semantic token. Reference tokens (`--gray-600`, `--brand-400`) and literal colours belong to `foundation/palette.css` and `foundation/tokens.css` only ([ADR-010](adr/ADR-010-theming-model.md)).
- A themed token carries both values in one `light-dark()` declaration. Never two blocks.
- Structural tokens — spacing, radius, layout, motion — are not themed.
- A new semantic colour token needs its contrast pair added to `scripts/check-contrast.mjs`. An unlisted pair is an unverified pair.

## Accessibility Baseline

A change that regresses any of these is not merged.

- Contrast meets WCAG 2.2 AA in **both** themes: 4.5:1 for body text, 3:1 for large text, UI boundaries and focus indicators. Verified by `npm run lint:contrast`.
- Every interactive element has a visible `:focus-visible` indicator.
- Interactive targets are at least 44 by 44 CSS pixels, or have equivalent spacing.
- Motion respects `prefers-reduced-motion`.
- Nothing pushes the page sideways. A horizontal scrollbar at 390px is a defect.
- Anything the header hides on a narrow screen is reachable another way. A toggle that reveals nothing is worse than no toggle.
- State is never carried by colour alone.
- Markup examples in documentation carry the correct roles, labels and `aria-*` attributes. Documentation teaches by example, so wrong examples propagate.

## Pull Requests

- One decision per pull request.
- Update [CHANGELOG.md](CHANGELOG.md) under `Unreleased`.
- Link the ADR or RFC when the change has one.
- Say which browsers and which colour scheme were checked. Both schemes, for any visual change.
- Commit messages use [Conventional Commits](https://www.conventionalcommits.org/): `feat(css):`, `fix(css):`, `docs:`, `chore:`.

## Language

English is canonical, per [ADR-002](adr/ADR-002-canonical-language-english.md). This covers code, comments, documents, commits and pull request descriptions.
