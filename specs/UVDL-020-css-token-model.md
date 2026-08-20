# UVDL-020 — CSS Token Model

**Status:** Draft  
**Version:** 0.5.0 Theming  
**Last Updated:** 2026-08-20  
**Depends on:** UVDL-010, UVDL-011, UVDL-012, ADR-003, ADR-004, ADR-009, ADR-010  
**Related:** `packages/css/foundation/palette.css`, `packages/css/foundation/tokens.css`

## Purpose

Define the token model UVDL uses in CSS: what a token is, which tier it belongs to, how it is named, and how a theme changes it.

## Scope

Manually maintained CSS custom properties, as shipped in the `packages/css` package.

## Non-Goals

This specification does not define:

- token generators;
- Style Dictionary integration;
- JSON or YAML token pipelines;
- Figma variables;
- SCSS output;
- platform-specific mobile tokens.

Automation is deferred by ADR-003 until repeated practical pain justifies it.

## Definitions

A **CSS token** is a CSS custom property that represents a reusable design decision.

A **reference token** is a raw value with no meaning attached. `--gray-900` is a colour, not a role.

A **semantic token** describes a role. `--text-primary` is what the language talks about.

## Tiers

```text
Reference tokens   palette.css    raw values, no meaning
        ↓
Semantic tokens    tokens.css     roles, themed
        ↓
Elements and Patterns             semantic tokens only
```

Rules:

- Reference tokens MUST live in `foundation/palette.css`.
- Semantic tokens MUST live in `foundation/tokens.css`.
- Semantic colour tokens MUST resolve to reference tokens, not to literal values.
- Element, pattern and project CSS MUST use semantic tokens only.
- Element, pattern and project CSS MUST NOT contain a literal colour.

The last three rules are enforced by `scripts/check-architecture.mjs` and run in CI.

## Naming

Token names MUST use kebab-case.

Token names MUST NOT use the `--uv-` prefix. The prefix was removed by ADR-004 in favour of readability; collisions are handled by cascade layers under ADR-009, not by naming.

Reference tokens are named `category-step`:

```css
--gray-900
--brand-600
--blue-400
```

Semantic tokens are named for their role:

```css
--surface-page
--text-primary
--action-primary-bg
--space-4
--radius-md
```

## Grouping

Tokens MUST be grouped by purpose:

- surface;
- text;
- border;
- action;
- state;
- typography;
- spacing;
- radius;
- shadow;
- layout;
- motion;
- z-index.

## Theming

Only semantic tokens are themed. Structural tokens — spacing, radius, layout, motion, typography scale — MUST NOT vary by theme, because a dark interface is not a differently spaced interface.

A themed token MUST carry both values in a single declaration using `light-dark()`, so the two themes cannot drift apart:

```css
:root {
  color-scheme: light dark;
  --surface-page: light-dark(var(--gray-0), var(--gray-950));
  --text-primary: light-dark(var(--gray-900), var(--gray-50));
}
```

Theme selection MUST work in both directions:

- with no explicit choice, the operating system decides;
- `[data-theme="light"]` and `[data-theme="dark"]` on the root element override the operating system.

Both are implemented by pinning `color-scheme`, which `light-dark()` resolves against. Pinning the scheme also corrects native form controls, scrollbars and spellcheck underlines, which a colour-only theme leaves in the wrong scheme.

## Contrast

Every semantic colour pair that appears on screen MUST meet WCAG 2.2 AA in every theme:

- 4.5:1 for body text;
- 3:1 for large text, UI boundaries, focus indicators and meaningful graphics.

Pairs are listed in `scripts/check-contrast.mjs` and verified in CI. Adding a semantic colour token means adding its pair; a pair that is not listed is not verified.

## Forced Colors

Under `forced-colors: active` the browser replaces colours with a system palette. UVDL MUST NOT fight this. Only properties the browser does not override — shadows in particular — are corrected.

## Rationale

The MVP must be useful before it is perfect.

The two-tier split exists because the flat model mixed two kinds of decision: `#d71920` belongs to a brand, `--space-4: 1rem` belongs to the language. Separating them makes a theme a reassignment rather than a rewrite, and makes contrast machine-checkable, because roles are explicit.

## References

- `adr/ADR-003-manual-css-before-builder.md`
- `adr/ADR-004-readable-token-naming.md`
- `adr/ADR-009-cascade-layers.md`
- `adr/ADR-010-theming-model.md`
- `packages/css/foundation/palette.css`
- `packages/css/foundation/tokens.css`

## Revision History

| Version | Date       | Changes                                                                                                    |
| ------- | ---------- | ---------------------------------------------------------------------------------------------------------- |
| 0.3.0   | 2026-07-09 | Initial CSS token model MVP                                                                                |
| 0.5.0   | 2026-08-20 | Two tiers, `light-dark()` theming, contrast requirement, forced-colors, `--uv-` prefix removed per ADR-004 |
