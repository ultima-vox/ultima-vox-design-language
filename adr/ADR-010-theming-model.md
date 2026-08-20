# ADR-010 — Theming Model

**Status:** Proposed  
**Date:** 2026-08-20  
**Version:** 0.4.0 Architecture

## Context

`foundation/tokens.css` defines every token as a flat literal in `:root`. There is one theme, it is light, and it is hardcoded.

Two consequences follow.

A project cannot support a dark colour scheme without redeclaring roughly thirty tokens. `prefers-color-scheme` is a user accessibility setting on every major platform, and ignoring it is a defect, not a missing feature.

The token file also mixes two different kinds of value. `#d71920` is a brand decision belonging to a project. `--space-4: 1rem` is a structural decision belonging to the language. ADR-007 already establishes brand as a secondary entity, but the token file does not reflect that separation.

## Decision

Proposed, not yet implemented. Requires acceptance before `tokens.css` changes.

Split tokens into two tiers.

**Reference tokens** are raw values with no meaning attached: palette steps, the spacing scale, radii, durations. They do not change between themes.

**Semantic tokens** describe a role: `--surface-page`, `--text-primary`, `--action-primary-bg`. They resolve to reference tokens and they are what themes reassign.

Only semantic tokens are themed. Element and pattern CSS may reference semantic tokens only.

## Proposed Mechanism

```css
:root {
  color-scheme: light;
  /* semantic tokens resolved to the light reference set */
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    /* semantic tokens resolved to the dark reference set */
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;
  /* same dark assignments */
}
```

The system preference is the default. `data-theme` on the root element is an explicit user override in both directions, and must win over the media query.

## Open Questions

1. Does the dark theme need its own brand action colour? `#d71920` on a dark surface fails contrast expectations that hold on white.
2. Do reference tokens live in a separate `foundation/palette.css`, or in a `@layer` sub-layer of foundation?
3. Is a high-contrast theme in scope for v0.5, or deferred until a real project needs it?
4. Should `forced-colors` (Windows high contrast) be handled here or in a separate accessibility ADR?

## Acceptance Criteria

- Every semantic colour pair meets WCAG 2.2 AA contrast in both themes, verified and recorded.
- No element or pattern file references a reference token directly.
- Switching `data-theme` repaints without a flash of the wrong theme.
- A project can retheme UVDL by redeclaring semantic tokens only.

## Consequences

### Positive

- Dark mode becomes a token assignment, not a rewrite.
- Brand values separate cleanly from structural values, matching ADR-007.
- Contrast becomes testable, because roles are explicit.

### Negative

- One more level of indirection in `tokens.css`.
- Every existing token reference must be audited against the semantic-only rule.
