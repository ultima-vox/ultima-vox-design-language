# Changelog

All notable changes to UVDL are recorded here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows [VERSIONING.md](VERSIONING.md).

## [Unreleased]

### Added

- `packages/css/templates/` — five files: `page`, `landing`, `listing`, `detail`, `article`. Loaded into a new `uvdl.templates` cascade layer, the strongest UVDL layer.
- `page-skip`, the skip link, and `page-has-sticky-header`, which keeps in-page links from landing underneath a sticky header. Both were rebuilt per project before.
- Print rules at page level.
- ADR-011 — template acceptance criteria, the template equivalent of ADR-008.
- UVDL-030 — template specification.
- `scripts/check-architecture.mjs` — fails the build when a template restyles a pattern or an element, and when any file reaches past the semantic token tier. Replaces `check-tokens.mjs`.
- `examples/article.html` — the Article and Page templates on real prose, with a working table of contents.
- `Element` and `Template` entities in the ontology, with their relationships and rules.

- `packages/css/foundation/palette.css` — reference tokens, split out of `tokens.css` per ADR-010.
- Dark colour scheme. Follows the operating system by default; `data-theme="light"` and `data-theme="dark"` on the root element override it in both directions.
- `forced-colors: active` handling. UVDL stops drawing shadows and lets the system palette through.
- `scripts/check-contrast.mjs` — verifies 42 colour pairs against WCAG 2.2 AA in both themes. Runs in CI.
- `scripts/check-architecture.mjs` — fails the build when an element, pattern or project file uses a reference token or a literal colour. Runs in CI.
- Theme switch in `examples/index.html`, including the inline script that prevents a flash of the wrong theme.
- `npm run lint:architecture` and `npm run lint:contrast`.

### Changed

- `examples/index.html` now sits on the `page` and `landing` templates instead of hand-rolled page CSS.
- Example page JavaScript moved to `examples/example.js`, shared by both pages.
- `ARCHITECTURE.md` model chain now names Element and Template, matching the vocabulary the rest of the repository uses.
- `npm run lint:tokens` became `npm run lint:architecture`.

- ADR-010 accepted, with all four open questions resolved.
- Semantic colour tokens now carry both themes in one `light-dark()` declaration instead of a flat light-only value.
- `color-scheme` is declared, so native form controls, scrollbars and spellcheck underlines follow the theme.
- UVDL-020 rewritten. It still mandated the `--uv-` prefix that ADR-004 removed in v0.3, and pointed at `packages/css/tokens.css`, a path that moved in v0.4.
- Browser baseline raised to Chrome 123+, Edge 123+, Firefox 120+, Safari 17.5+ by adopting `light-dark()`.
- Every CSS file header now reads 0.5.0.

### Fixed

Three contrast failures, found by verifying pairs for the first time:

- `--border-strong` was 2.56:1 against the page, below the 3:1 required of a UI boundary. Now `--gray-500`.
- `--danger` was 4.47:1 on a muted surface in light. Now `--red-700`.
- The primary action fell to 4.00:1 on hover in dark. It now uses a lighter background with a near-black label, at 6.06:1.

### Added

- `LICENSE` — MIT.
- `package.json` — package metadata, `exports` map, lint scripts.
- `packages/css/index.css` — single entry point declaring cascade layer order.
- ADR-009 — cascade layers and single entry point.
- ADR-010 — theming model (Proposed).
- `CHANGELOG.md`, `CONTRIBUTING.md`, `.gitignore`, `.gitattributes`, `.editorconfig`.
- Stylelint and Prettier configuration.
- GitHub Actions CI running lint on every pull request.
- Issue and pull request templates, including ADR and RFC forms.
- `examples/index.html` — reference page composing every pattern.
- `prefers-reduced-motion` handling in `foundation/base.css`.

### Changed

- CSS files no longer `@import` each other. `index.css` is the only importer.
- `.field-control:focus` is now `:focus-visible`, so the ring appears for keyboard use rather than on every click.
- `README.md` — corrected version and milestone state.
- `VERSIONING.md` — release stages now match what has actually shipped.
- `ARCHITECTURE.md` — repository layers marked as present or planned.

### Fixed

- Version drift: root documents claimed `0.1.0 Foundation` while `packages/css` shipped `0.4.0`.
- `README.md` claimed no production CSS existed. Twenty-four CSS files existed.

## [0.4.0] — 2026-07-09

### Added

- CSS package: 5 foundation files, 11 elements, 8 patterns.
- ADR-006 — CSS layer structure, moving to `foundation/`, `elements/`, `patterns/`.
- ADR-007 — brand as secondary entity.
- ADR-008 — element acceptance criteria.
- Specs UVDL-010 through UVDL-014, UVDL-020.

## [0.3.0] — 2026-07-09

### Added

- ADR-003 — manual CSS before builder.
- ADR-004 — readable token naming, `--uv-` prefix removed.
- ADR-005 — intent-first actions.

## [0.1.0] — 2026-07-09

### Added

- Foundation documents: charter, manifesto, north star, founding decisions, governance, versioning, RFC process, ADR process, knowledge model, terminology, architecture.
- ADR-001 — core and lab separation.
- ADR-002 — English as canonical language.
- Ontology and idea backlog.
