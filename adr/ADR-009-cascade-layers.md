# ADR-009 — Cascade Layers and Single Entry Point

**Status:** Accepted  
**Date:** 2026-08-20  
**Version:** 0.4.0 Architecture

## Context

ADR-006 organised CSS by responsibility using directories: `foundation/`, `elements/`, `patterns/`.

Directories express intent to a human reader, but the browser knows nothing about them. The actual cascade was resolved only by selector specificity and link order.

Two problems followed.

First, every element and pattern file began with `@import url('../foundation/tokens.css')`. Each `@import` is a blocking request discovered only after the parent stylesheet is parsed, so the MVP shipped a request waterfall and re-parsed the token file many times.

Second, ADR-004 removed the `--uv-` prefix in favour of readability and accepted collision risk as a known negative. A consuming project that writes `.action { background: blue }` had to win by specificity or source order, which is fragile and unpredictable.

## Decision

UVDL CSS declares an explicit cascade layer order and ships a single entry point.

```css
@layer uvdl.foundation, uvdl.elements, uvdl.patterns;
```

`packages/css/index.css` is the entry point. It declares the layer order first, then imports every file into its layer using `@import url("...") layer(uvdl.<name>)`.

Individual CSS files no longer import anything.

## Rules

- Layer order is declared once, in `index.css`, before any import.
- `foundation` is the weakest UVDL layer, `patterns` the strongest.
- No UVDL file contains an `@import`. Only `index.css` imports.
- No UVDL rule uses `!important`, except inside the reduced-motion escape hatch in `foundation/base.css`.
- Consuming projects write their own CSS unlayered, which always beats every layer.
- A project that wants to be beaten by UVDL may define its own layer before UVDL's.

## Consequences

### Positive

- Project CSS reliably overrides UVDL without specificity wars. This is the mitigation ADR-004 deferred.
- One request instead of a discovery waterfall of twenty-three.
- `tokens.css` is parsed once.
- Layer names make the architecture in ADR-006 observable in DevTools, not just in the folder tree.
- Custom properties in `:root` remain overridable by an unlayered project declaration.

### Negative

- Importing a single file such as `elements/action.css` no longer pulls in tokens. Standalone use must load `foundation/tokens.css` first.
- Cascade layers require a modern browser. Browsers without `@layer` support drop the whole stylesheet, they do not degrade to unlayered CSS.

## Browser Support

Cascade layers are supported in Chrome 99+, Edge 99+, Firefox 97+ and Safari 15.4+, all shipped in 2022.

UVDL targets browsers with native `@layer`, `color-mix()` and `dvh` support. This is stated as a baseline in `README.md` rather than polyfilled.

ADR-010 later raised the floor to Chrome 123, Edge 123, Firefox 120 and Safari 17.5 by adopting `light-dark()`. The baseline in `README.md` is the authoritative one.

## Alternatives Rejected

**Keep per-file imports.** Costs performance, and leaves the ADR-004 collision risk unmitigated.

**Reintroduce the `--uv-` prefix.** Reverses an accepted decision to solve a problem layers already solve, and only protects custom properties, not class names.

**Build step to concatenate.** ADR-003 states manual CSS before builder. A native entry file needs no tooling.
