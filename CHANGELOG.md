# Changelog

All notable changes to UVDL are recorded here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows [VERSIONING.md](VERSIONING.md).

## [Unreleased]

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
