# Ultima Vox Design Language

**Status:** Draft  
**Version:** 0.5.0  
**Codename:** Theming  
**License:** MIT

## What is UVDL?

Ultima Vox Design Language is an engineering language for designing digital products.

It is not only a UI kit, CSS framework, component library, or visual style guide.

UVDL exists to help teams make better product, UX, UI, content, accessibility, and frontend decisions with less guesswork and more validated knowledge.

## Motto

> Decisions before Components.

## Purpose

UVDL exists to reduce bad design decisions by turning intuition into structured, reusable, and testable knowledge.

## Quick Start

One stylesheet imports the whole language:

```html
<link rel="stylesheet" href="/path/to/uvdl/packages/css/index.css" />
```

```html
<section class="hero">
  <div class="container hero-inner">
    <div class="hero-content">
      <h1 class="text-display">Main intent</h1>
      <p class="text-subtitle">Supporting explanation.</p>
      <div class="hero-actions">
        <a class="action action-main" href="#">Primary action</a>
      </div>
    </div>
  </div>
</section>
```

`examples/index.html` composes every element and pattern on one page. Open it directly in a browser, no build step.

Project CSS should be written outside any cascade layer. Unlayered rules always beat UVDL's layers, so a project overrides UVDL without specificity tricks. See [ADR-009](adr/ADR-009-cascade-layers.md).

## Theming

UVDL follows the operating system colour scheme out of the box. An explicit choice overrides it in both directions:

```html
<html data-theme="dark"></html>
```

Semantic tokens carry both values in one declaration, so the two themes cannot drift apart:

```css
--surface-page: light-dark(var(--gray-0), var(--gray-950));
```

Retheming a project means redeclaring semantic tokens. Elements and patterns never need to change, and never reference a raw colour. See [ADR-010](adr/ADR-010-theming-model.md) and [UVDL-020](specs/UVDL-020-css-token-model.md).

Every colour pair the language puts on screen is checked against WCAG 2.2 AA in both themes on every pull request. Nothing merges below threshold.

## Browser Baseline

UVDL uses native cascade layers, `light-dark()`, `color-mix()`, logical properties and `dvh` units. This means Chrome 123+, Edge 123+, Firefox 120+ and Safari 17.5+.

There is no build step and no polyfill. See [ADR-003](adr/ADR-003-manual-css-before-builder.md).

## Repository Map

| Path            | Contains                                                               |
| --------------- | ---------------------------------------------------------------------- |
| `adr/`          | Architecture Decision Records — accepted decisions and their reasoning |
| `rfc/`          | Requests for Comments — proposals under discussion                     |
| `specs/`        | Formal specifications of the ontology, entities and token model        |
| `ontology/`     | Machine-readable ontology (`uvdl-ontology.yaml`)                       |
| `ideas/`        | Unvalidated concept backlog                                            |
| `packages/css/` | The CSS implementation of Core                                         |
| `examples/`     | Reference pages                                                        |

## Current Milestone

### v0.5.0 — Theming

The CSS package implements Core as 6 foundation files, 11 elements and 8 patterns, organised by responsibility per [ADR-006](adr/ADR-006-css-layer-structure.md) and loaded through one layered entry point per [ADR-009](adr/ADR-009-cascade-layers.md).

Tokens are split into a reference tier and a semantic tier, and both colour schemes ship verified against WCAG 2.2 AA per [ADR-010](adr/ADR-010-theming-model.md).

Element vocabulary is deliberately small and closed. A new element must satisfy every criterion in [ADR-008](adr/ADR-008-element-acceptance-criteria.md) before it is added.

Five templates compose those patterns into pages, under acceptance criteria as strict as the ones that govern elements ([ADR-011](adr/ADR-011-template-acceptance-criteria.md)). A template that restyles a pattern fails CI.

Full history is in [CHANGELOG.md](CHANGELOG.md). Release stages are in [VERSIONING.md](VERSIONING.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

Decisions change through process, not through pull requests alone. A change to terminology, architecture, the token model or an element contract needs an ADR ([ADR_PROCESS.md](ADR_PROCESS.md)) or an RFC ([RFC_PROCESS.md](RFC_PROCESS.md)) before the code changes.

## First Reference Project

`mechaniki.ru` is the first planned reference implementation of UVDL.
