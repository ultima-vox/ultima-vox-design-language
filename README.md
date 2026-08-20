# Ultima Vox Design Language

**Status:** Draft  
**Version:** 0.4.0  
**Codename:** Architecture  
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

## Browser Baseline

UVDL uses native cascade layers, `color-mix()`, logical properties and `dvh` units. This means Chrome 111+, Edge 111+, Firefox 113+ and Safari 16.4+.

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

### v0.4.0 — Architecture

Foundation documents are stable. The CSS package implements Core as 5 foundation files, 11 elements and 8 patterns, organised by responsibility per [ADR-006](adr/ADR-006-css-layer-structure.md).

Element vocabulary is deliberately small and closed. A new element must satisfy every criterion in [ADR-008](adr/ADR-008-element-acceptance-criteria.md) before it is added.

Full history is in [CHANGELOG.md](CHANGELOG.md). Release stages are in [VERSIONING.md](VERSIONING.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

Decisions change through process, not through pull requests alone. A change to terminology, architecture, the token model or an element contract needs an ADR ([ADR_PROCESS.md](ADR_PROCESS.md)) or an RFC ([RFC_PROCESS.md](RFC_PROCESS.md)) before the code changes.

## First Reference Project

`mechaniki.ru` is the first planned reference implementation of UVDL.
