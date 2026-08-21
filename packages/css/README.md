# UVDL CSS Package

**Status:** Draft  
**Version:** 0.5.0 Theming

## Purpose

This package contains the first practical CSS implementation of UVDL.

The MVP is intentionally simple:

```text
manual tokens
  ↓
base CSS
  ↓
elements
  ↓
patterns
  ↓
reference project usage
```

No Builder, Compiler, Style Dictionary, schema validation, or generated CSS is used at this stage.

`index.css` is written by hand, not generated.

## Structure

```text
packages/css/
  index.css

  foundation/
    fonts.css
    palette.css
    tokens.css
    base.css
    typography.css
    layout.css

  elements/
    action.css
    brand.css
    dialog.css
    disclosure.css
    field.css
    icon.css
    media.css
    navigation.css
    notice.css
    status.css
    surface.css

  patterns/
    catalog.css
    contact.css
    faq.css
    footer.css
    form.css
    header.css
    hero.css
    pricing.css

  templates/
    page.css
    landing.css
    listing.css
    detail.css
    article.css
```

## Dependency Graph

Dependencies are one-way.

```text
Foundation
  ↓
Elements
  ↓
Patterns
  ↓
Templates
  ↓
Applications
```

Rules:

- Foundation imports nothing from Elements or Patterns.
- Elements may import Foundation.
- Patterns may import Foundation and use Elements in markup.
- Patterns must not depend on project business classes.
- Projects may import everything they need.

## Foundation Files

- `foundation/fonts.css` — project font roles and presets.
- `foundation/palette.css` — reference tokens: raw values with no meaning attached.
- `foundation/tokens.css` — semantic tokens: roles, themed for light and dark.
- `foundation/base.css` — reset and base HTML element styles.
- `foundation/typography.css` — text scale utility classes.
- `foundation/layout.css` — container, section, stack, cluster and grid utilities.

## Element Files

- `elements/action.css` — universal action element.
- `elements/brand.css` — universal brand identity element.
- `elements/dialog.css` — universal focused interaction element.
- `elements/disclosure.css` — universal show/hide information element.
- `elements/field.css` — universal input and form field element.
- `elements/icon.css` — universal icon element.
- `elements/media.css` — universal visual media element.
- `elements/navigation.css` — universal navigation element.
- `elements/notice.css` — user-facing notice element.
- `elements/status.css` — object state element.
- `elements/surface.css` — universal information surface element.

## Pattern Files

- `patterns/catalog.css` — scan, compare and choose from a collection.
- `patterns/contact.css` — choose a communication path or submit a request.
- `patterns/faq.css` — resolve doubts and reduce decision friction.
- `patterns/footer.css` — closing navigation, brand and meta information.
- `patterns/form.css` — provide structured information and complete a request.
- `patterns/header.css` — persistent orientation and primary navigation.
- `patterns/hero.css` — main intent and first decision.
- `patterns/pricing.css` — compare offers and choose a commitment level.

## Template Files

- `templates/page.css` — the shell: header, main, footer, skip link, print rules.
- `templates/landing.css` — carry one intent from the first screen to a decision.
- `templates/listing.css` — narrow a collection, then choose from it.
- `templates/detail.css` — present one object in enough depth to commit to it.
- `templates/article.css` — sustain reading to the end of an argument.

Each one is rendered by an example page: `examples/index.html` for landing, then `listing.html`, `detail.html` and `article.html`. A template with no example is verified by nothing, and `npm run lint:architecture` says so.

A Template owns page-level structure only: the order of its patterns, the relationship between regions, and behaviour that exists only at page level. A Template that restyles a pattern is a defect, and `npm run lint:architecture` fails the build for it. See [ADR-011](../../adr/ADR-011-template-acceptance-criteria.md) and [UVDL-030](../../specs/UVDL-030-templates.md).

## Composition Matrix

| Pattern | Main Elements                                         |
| ------- | ----------------------------------------------------- |
| Header  | Brand · Navigation · Action · Surface                 |
| Hero    | Surface · Media · Action · Status · Typography        |
| Footer  | Brand · Navigation · Surface · Typography             |
| FAQ     | Disclosure · Surface · Typography                     |
| Contact | Field · Action · Notice · Surface · Icon · Typography |
| Pricing | Surface · Status · Action · Icon · Typography         |
| Catalog | Surface · Media · Status · Action · Icon · Typography |
| Form    | Field · Action · Notice · Surface · Typography        |

## Usage

One import loads the whole language:

```html
<link rel="stylesheet" href="/path/to/uvdl/packages/css/index.css" />
```

`index.css` declares the cascade layer order before importing anything:

```css
@layer uvdl.foundation, uvdl.elements, uvdl.patterns;
```

Project CSS written outside a layer beats every UVDL layer, so a project overrides UVDL by writing ordinary CSS. No `!important`, no specificity escalation. See [ADR-009](../../adr/ADR-009-cascade-layers.md).

### Partial Use

Individual files do not import their dependencies. Loading one element means loading its foundation first:

```html
<link rel="stylesheet" href="/path/to/uvdl/packages/css/foundation/tokens.css" />
<link rel="stylesheet" href="/path/to/uvdl/packages/css/foundation/base.css" />
<link rel="stylesheet" href="/path/to/uvdl/packages/css/elements/action.css" />
```

Files loaded this way are unlayered. Mixing partial links with `index.css` is unsupported, because the unlayered copy will beat the layered one.

## Theming

The package follows the operating system colour scheme with no configuration. An explicit choice overrides it in both directions:

```html
<html data-theme="dark"></html>
```

Each themed token carries both values in one declaration, so light and dark cannot drift apart:

```css
--surface-page: light-dark(var(--gray-0), var(--gray-950));
```

Switching themes works by pinning `color-scheme`, which `light-dark()` resolves against. That also puts native form controls, scrollbars and spellcheck underlines into the right scheme, which a colour-only theme leaves behind.

Store an explicit choice and apply it before first paint, or the page flashes the other theme:

```html
<script>
  const stored = localStorage.getItem("uvdl-theme");
  if (stored === "light" || stored === "dark") {
    document.documentElement.dataset.theme = stored;
  }
</script>
```

### Token Tiers

```text
palette.css   reference tokens   --gray-900, --brand-600   raw values
tokens.css    semantic tokens    --text-primary            roles, themed
elements, patterns, projects     semantic tokens only
```

Elements, patterns and project CSS must never use a reference token or a literal colour. `npm run lint:architecture` enforces it.

### Contrast

Every colour pair the language puts on screen is verified against WCAG 2.2 AA in both themes by `npm run lint:contrast`, which runs in CI. Adding a semantic colour token means adding its pair to `scripts/check-contrast.mjs`; an unlisted pair is an unverified pair.

### Forced Colors

Under `forced-colors: active` the browser replaces colours with a system palette. UVDL steps aside and only removes shadows, which the browser does not override.

## Page Rule

A page wraps everything in the shell, so the footer of a short page still sits at the bottom and the skip link is the first thing a keyboard reaches:

```html
<div class="page page-has-sticky-header">
  <a class="action action-neutral page-skip" href="#main">Skip to content</a>
  <header class="header header-sticky page-header">...</header>
  <main class="page-main landing" id="main">...</main>
  <footer class="footer page-footer">...</footer>
</div>
```

`page-has-sticky-header` keeps in-page links from landing underneath the header.

## Naming Rule

UVDL CSS tokens do not use a brand prefix in the MVP.

Prefer readable names:

```css
--surface-page
--text-primary
--action-primary-bg
--space-4
--radius-md
```

## Architecture Rule

Core CSS must avoid business-domain names.

Good:

```html
<article class="surface surface-card"></article>
```

Project-specific:

```html
<article class="surface surface-card service-card"></article>
```

`surface surface-card` belongs to UVDL.

`service-card` belongs to the project.

## Pattern Rule

A Pattern is a composition of Elements.

A Pattern should mostly define layout, spacing, alignment and responsive behavior.

A Pattern should not duplicate Element responsibility.

Good:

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
    <div class="hero-media">
      <div class="media media-wide"></div>
    </div>
  </div>
</section>
```

## Brand Rule

UVDL may define brand structure, but not project-specific identity assets.

Good:

```html
<a class="brand" href="/" aria-label="Homepage">
  <img class="brand-mark" src="/logo.svg" alt="" />
  <span class="brand-text">
    <span class="brand-name">Project Name</span>
    <span class="brand-tagline">Project tagline</span>
  </span>
</a>
```

`brand`, `brand-mark`, `brand-name`, and `brand-tagline` belong to UVDL.

The logo file, project name, and tagline belong to the project.

## Navigation Rule

UVDL defines navigation as movement between information areas.

Header, footer, tabs, breadcrumbs, pagination and sidebars are patterns that may use `navigation`.

Good:

```html
<nav class="navigation navigation-horizontal" aria-label="Primary navigation">
  <ul class="navigation-list">
    <li class="navigation-item">
      <a class="navigation-link" href="/" aria-current="page">Home</a>
    </li>
  </ul>
</nav>
```

## Header Rule

Below 900px the header hides its navigation and shows `header-toggle`. UVDL styles the open state from `aria-expanded`, and the project supplies the five lines that flip it:

```html
<button
  class="action action-neutral action-sm header-toggle"
  type="button"
  aria-expanded="false"
  aria-controls="primary-navigation"
>
  Menu
</button>
```

```js
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
});
```

The actions region is never hidden, because on a narrow screen it holds the toggle. An action a project is willing to lose on a phone is marked `header-action-optional`.

## Notice and Status Rule

Notice and Status are not the same concept.

`notice` communicates something the human should know now.

```html
<div class="notice notice-warning">
  <div class="notice-content">
    <strong class="notice-title">Limited time</strong>
    <p class="notice-text">The offer ends soon.</p>
  </div>
</div>
```

`status` describes the state of an object.

```html
<span class="status status-success">
  <span class="status-dot" aria-hidden="true"></span>
  Available
</span>
```

## Icon Rule

Icons support recognition, orientation, or state.

Icons should not replace text by default.

```html
<span class="icon icon-sm" aria-hidden="true">
  <svg viewBox="0 0 24 24"></svg>
</span>
```

## Media Rule

Media displays visual content such as images, video, illustrations, maps, or embeds.

```html
<figure>
  <div class="media media-wide">
    <img src="/image.jpg" alt="Description" />
  </div>
  <figcaption class="media-caption">Image caption</figcaption>
</figure>
```

## Disclosure Rule

Disclosure shows or hides related information on demand.

FAQ and accordion patterns may use `disclosure`.

```html
<details class="disclosure">
  <summary class="disclosure-summary">
    Question
    <span class="disclosure-indicator" aria-hidden="true">⌄</span>
  </summary>
  <div class="disclosure-content">Answer text.</div>
</details>
```

## Dialog Rule

Dialog temporarily moves the human into a focused interaction context.

Use it only when interruption is justified.

```html
<dialog class="dialog" aria-labelledby="dialog-title">
  <div class="dialog-panel">
    <header class="dialog-header">
      <div>
        <h2 class="dialog-title" id="dialog-title">Dialog title</h2>
        <p class="dialog-description">Short explanation.</p>
      </div>
      <button class="dialog-close" type="button" aria-label="Close">×</button>
    </header>
    <div class="dialog-body">Dialog content.</div>
    <footer class="dialog-footer">
      <button class="action action-neutral" type="button">Cancel</button>
      <button class="action action-main" type="button">Confirm</button>
    </footer>
  </div>
</dialog>
```

## Core Elements Status

The CSS Elements MVP is complete when the following files exist:

```text
action.css
brand.css
dialog.css
disclosure.css
field.css
icon.css
media.css
navigation.css
notice.css
status.css
surface.css
```

## Current Patterns Status

The initial commercial-site Patterns MVP currently includes:

```text
catalog.css
contact.css
faq.css
footer.css
form.css
header.css
hero.css
pricing.css
```

## Rule

If something can be written manually in 10 minutes, do not automate it yet.

Automation appears after repeated practical pain.
