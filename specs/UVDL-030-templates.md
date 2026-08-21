# UVDL-030 — Templates

**Status:** Draft  
**Version:** 0.5.0 Theming  
**Last Updated:** 2026-08-20  
**Depends on:** UVDL-011, UVDL-013, ADR-008, ADR-009, ADR-011  
**Related:** `packages/css/templates/`

## Purpose

Define what a Template is in UVDL, what it owns, what it must never own, and which templates exist.

## Definitions

A **Template** is a page-level composition of Patterns that answers one Intent end to end.

A **Pattern** owns how a region of a page looks and behaves. A Template owns what the page is for.

## Composition Rules

A Template MUST be assembled from existing Patterns and Elements.

A Template MUST NOT introduce a new interface responsibility. A new responsibility is an Element, and must first pass ADR-008.

A Template MUST NOT restyle a Pattern or an Element. A selector such as `.listing .action` is a defect.

A Template MAY define:

- the order and rhythm of the patterns it contains;
- the relationship between page regions, such as filters beside results;
- behaviour that exists only at page level.

Page-level behaviour includes the skip link, anchor offsets under a sticky header, the footer of a short page, and print rules.

The composition rules are enforced by `scripts/check-architecture.mjs` and run in CI.

## Prose Exception

`article-body` is the single scope in which a Template MAY style bare HTML elements.

Prose rhythm is a property of running text, not of the interface around it. Outside `article-body` this exception does not apply.

## Cascade Layer

Templates load into `uvdl.templates`, the strongest UVDL layer:

```css
@layer uvdl.foundation, uvdl.elements, uvdl.patterns, uvdl.templates;
```

A page-level decision legitimately outranks a pattern default. Project CSS stays unlayered and beats all four layers.

## Template Set

| Template  | Intent                                   | Key regions                                                |
| --------- | ---------------------------------------- | ---------------------------------------------------------- |
| `page`    | Shell shared by every template           | `page-header`, `page-main`, `page-footer`, `page-skip`     |
| `landing` | Carry one intent to a decision           | pattern sequence, `landing-closing`                        |
| `listing` | Narrow a collection, then choose from it | `listing-filters`, `listing-results`, `listing-pagination` |
| `detail`  | Commit to one object                     | `detail-media`, `detail-summary`, `detail-sections`        |
| `article` | Read to the end of an argument           | `article-body`, `article-aside`, `article-footer`          |

`page` answers no intent by itself and is therefore not a Template under ADR-011 criterion 1. It is accepted as the shell every Template needs.

Every Template MUST appear in an example page. A template that no example renders is verified by nothing, since the render check in ADR-012 only sees what `examples/` puts on screen. This is enforced by `scripts/check-architecture.mjs`.

## Accessibility Requirements

A Template MUST NOT change reading order to achieve a layout. Where a region moves at a breakpoint, it moves without leaving the DOM order it had. `listing-filters` stays before `listing-results` in both layouts.

A page using a sticky header MUST carry `page-has-sticky-header`, so in-page links do not land underneath it.

A sticky region MUST become static when the viewport is too short or too narrow for it. A sticky summary that fills a phone screen hides the content it exists to support.

`page-skip` MUST remain focusable. It is moved out of view by transform, never by `display: none`, which would remove it from the tab order.

## Non-Goals

This specification does not define:

- page templates for a specific business domain;
- CMS templates or their data bindings;
- routing, navigation state, or page transitions.

A project's own page is a project's own page. UVDL names only the page shapes that recur across products.

## Rationale

The promotion path ends at Templates, so Templates are where the language either holds or fragments. Without a boundary, every project's page-level CSS reaches into patterns and each product ends up with a private fork of the language.

Fixing the boundary in a specification, and then enforcing it in CI, is what keeps a Template a composition rather than an override.

## References

- `adr/ADR-008-element-acceptance-criteria.md`
- `adr/ADR-009-cascade-layers.md`
- `adr/ADR-011-template-acceptance-criteria.md`
- `packages/css/templates/`
- `examples/index.html`, `examples/listing.html`, `examples/detail.html`, `examples/article.html`

## Revision History

| Version | Date       | Changes                                               |
| ------- | ---------- | ----------------------------------------------------- |
| 0.5.0   | 2026-08-20 | Initial template specification, five files, one shell |
