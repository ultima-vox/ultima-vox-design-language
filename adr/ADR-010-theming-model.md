# ADR-010 — Theming Model

**Status:** Accepted  
**Date:** 2026-08-20  
**Version:** 0.5.0 Theming

## Context

`foundation/tokens.css` defines every token as a flat literal in `:root`. There is one theme, it is light, and it is hardcoded.

Two consequences follow.

A project cannot support a dark colour scheme without redeclaring roughly thirty tokens. `prefers-color-scheme` is a user accessibility setting on every major platform, and ignoring it is a defect, not a missing feature.

The token file also mixes two different kinds of value. `#d71920` is a brand decision belonging to a project. `--space-4: 1rem` is a structural decision belonging to the language. ADR-007 already establishes brand as a secondary entity, but the token file does not reflect that separation.

## Decision

Split tokens into two tiers.

**Reference tokens** are raw values with no meaning attached: palette steps, the spacing scale, radii, durations. They do not change between themes.

**Semantic tokens** describe a role: `--surface-page`, `--text-primary`, `--action-primary-bg`. They resolve to reference tokens and they are what themes reassign.

Only semantic tokens are themed. Element and pattern CSS may reference semantic tokens only.

## Mechanism

Every themed token carries both values in one declaration:

```css
:root {
  color-scheme: light dark;
  --surface-page: light-dark(var(--gray-0), var(--gray-950));
}

:root[data-theme="light"] {
  color-scheme: light;
}

:root[data-theme="dark"] {
  color-scheme: dark;
}
```

`light-dark()` resolves against the computed `color-scheme`, so pinning the scheme is the entire switch. The system preference is the default, and `data-theme` overrides it in both directions.

Two separate blocks were rejected. A light value and a dark value written far apart drift apart. One declaration cannot.

Pinning `color-scheme` rather than only swapping colours also fixes native form controls, scrollbars, and spellcheck underlines, which a colour-only theme leaves rendering in the wrong scheme.

## Resolved Questions

**1. Does the dark theme need its own brand action colour?**

Yes. `--brand-600` with a white label gives 5.19:1, which passes, but its hover state `--brand-700` is darker still and reads as receding on a dark page. In dark the primary action now uses `--brand-400` with a near-black label at 6.06:1, and brightens to `--brand-300` on hover. Direction of emphasis is preserved: hover moves toward the light in dark, and toward the dark in light.

**2. Where do reference tokens live?**

In `foundation/palette.css`, imported into the same `uvdl.foundation` layer. A separate file, not a sub-layer: the boundary is about authorship, not cascade weight, and `scripts/check-architecture.mjs` enforces it by path.

**3. Is a high-contrast theme in scope?**

No. Deferred until a real project needs it. `forced-colors: active` is handled instead, which is what Windows high contrast users actually get. UVDL steps aside there and only removes shadows, which the browser does not override.

**4. Where is `forced-colors` handled?**

Here, in `tokens.css`. It is three declarations, not an architecture, and a separate accessibility ADR would have been ceremony.

## Contrast Corrections Required by This Decision

Verifying every pair surfaced four failures, three of them pre-existing in the light theme:

| Token                         | Was           | Now           | Reason                                                           |
| ----------------------------- | ------------- | ------------- | ---------------------------------------------------------------- |
| `--border-strong`             | `--gray-300`  | `--gray-500`  | 2.56:1 against the page, below the 3:1 required of a UI boundary |
| `--danger`, light             | `--red-600`   | `--red-700`   | 4.47:1 on a muted surface, below 4.5:1                           |
| `--action-primary-bg`, dark   | `--brand-600` | `--brand-400` | hover state fell to 4.00:1                                       |
| `--action-primary-text`, dark | `--gray-0`    | `--gray-950`  | follows from the lighter action background                       |

## Acceptance Criteria

All met at the time of acceptance.

- Every semantic colour pair meets WCAG 2.2 AA in both themes. 42 pairs verified by `scripts/check-contrast.mjs`, run in CI.
- No element or pattern file references a reference token or a literal colour. Enforced by `scripts/check-architecture.mjs`, run in CI.
- Switching `data-theme` repaints without a flash of the wrong theme, provided the stored choice is applied before first paint. `examples/index.html` shows the inline script that does it.
- A project can retheme UVDL by redeclaring semantic tokens only.

## Consequences

### Positive

- Dark mode becomes a token assignment, not a rewrite.
- Brand values separate cleanly from structural values, matching ADR-007.
- Contrast becomes testable, because roles are explicit.

### Negative

- One more level of indirection in `tokens.css`.
- Every existing token reference had to be audited against the semantic-only rule.
- `light-dark()` raises the browser baseline to Chrome 123, Edge 123, Firefox 120 and Safari 17.5. This is a harder floor than the cascade layers introduced in ADR-009.
- A project that only redeclares `--surface-page` without also pinning `color-scheme` will get UVDL colours over the wrong native controls.
