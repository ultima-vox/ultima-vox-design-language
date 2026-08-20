# ADR-011 — Template Acceptance Criteria

**Status:** Accepted  
**Date:** 2026-08-20  
**Version:** 0.5.0 Theming

## Context

ADR-008 closed the Element vocabulary against growth by imitation. Templates carry the same risk in a worse form: a template looks like a page, every project has pages, and so a template library grows one project at a time until it is a folder of past clients.

The promotion path in `ARCHITECTURE.md` ends at Templates, and `VERSIONING.md` promises them in v0.5. Without criteria, the first three projects would define the set by accident.

There is a second, sharper risk. A pattern already owns its own appearance, spacing and responsive behaviour. A template that reaches inside a pattern to adjust it turns every page into a fork of the language, which is the exact failure UVDL exists to prevent.

## Decision

A Template is a page-level composition of Patterns that answers one Intent end to end.

A new Template may be introduced only if it satisfies all of the following.

## Criteria

### 1. Whole-Page Responsibility

A Template must answer one intent for a complete page, not decorate a region of one.

Examples:

- `Landing` carries a single intent from the first screen to a decision.
- `Listing` narrows a collection, then chooses from it.
- `Detail` presents one object in enough depth to commit to it.
- `Article` sustains reading to the end of an argument.

Counterexample:

- `Two Column` is a layout, not an intent. It answers nothing.

### 2. Composition Only

A Template must be assembled from existing Patterns and Elements. If a Template needs a new interface responsibility, that responsibility belongs to an Element and must first pass ADR-008.

### 3. Structure Only

A Template owns page-level structure and nothing else:

- the order and rhythm of its patterns;
- the relationship between page regions, such as filters beside results;
- behaviour that only exists at page level: the skip link, anchor offsets under a sticky header, print rules, the footer of a short page.

A Template must not restyle a Pattern or an Element. `.listing .action { ... }` is a defect, not a template.

`Article` is the single deliberate exception, and only inside `.article-body`. Prose rhythm is a property of running text, not of the interface around it.

### 4. Rule of Three

A Template should recur across at least three genuinely different products, not three pages of one product.

Counterexample:

- `Pricing Page` is Landing with the Pricing pattern promoted. It is a page a project builds, not a template the language owns.

### 5. Non-Composability

A new Template must not be reachable from an existing Template plus a modifier.

| Candidate          | Existing UVDL Template                                                                  |
| ------------------ | --------------------------------------------------------------------------------------- |
| Home page          | Landing                                                                                 |
| Search results     | Listing                                                                                 |
| Category page      | Listing                                                                                 |
| Product page       | Detail                                                                                  |
| Service page       | Detail                                                                                  |
| Blog post          | Article                                                                                 |
| Documentation page | Article, with `article-aside`                                                           |
| Checkout           | Not yet accepted. Multi-step commitment is a distinct intent and needs its own evidence |

## Cascade Layer

Templates are added to the layer order from ADR-009:

```css
@layer uvdl.foundation, uvdl.elements, uvdl.patterns, uvdl.templates;
```

Templates are the strongest UVDL layer, because a page-level decision legitimately outranks a pattern default. Project CSS remains unlayered and still beats all four.

## Initial Set

Four templates, plus the shell they share.

| Template  | Intent                                            | Composed from                                      |
| --------- | ------------------------------------------------- | -------------------------------------------------- |
| `page`    | The shell: header, main, footer, skip link, print | Every pattern                                      |
| `landing` | Carry one intent to a decision                    | Hero, Catalog, Pricing, FAQ, Contact, Footer       |
| `listing` | Narrow a collection, then choose                  | Catalog, Field, Action, Navigation                 |
| `detail`  | Commit to one object                              | Media, Surface, Status, Action, Disclosure, Notice |
| `article` | Read to the end                                   | Typography, Media, Surface, Navigation             |

`page` is not a template by criterion 1, since it answers no intent by itself. It is accepted as the shell every template needs, and is named as such rather than pretending otherwise.

## Consequences

### Positive

- The template set stays small enough to learn in one sitting.
- Patterns keep single ownership of their own appearance.
- Page-level accessibility concerns — skip link, anchor offsets under sticky headers — get one home instead of being rebuilt per project.

### Negative

- Some real pages will not match a template exactly. Composing patterns directly, without a template, stays a supported and unremarkable choice.
- Criterion 4 cannot be satisfied honestly until UVDL has three reference projects. Until then the initial set is provisional, and `mechaniki.ru` is the first test of it.

## Core Principle

A Pattern owns how a region looks. A Template owns what a page is for. A Template that styles a region has taken something that was not its to take.
