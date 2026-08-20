# Versioning

**Status:** Draft  
**Version:** 0.5.0 Theming  
**Last Updated:** 2026-08-20

## Purpose

This document defines how UVDL releases are versioned.

## Versioning Model

UVDL uses semantic versioning principles:

```text
MAJOR.MINOR.PATCH
```

## Release Stages

Shipped stages are marked. See [CHANGELOG.md](CHANGELOG.md) for what each one contained.

### v0.1 — Foundation — shipped

Project purpose, governance, knowledge model, terminology, and architecture.

### v0.2 — Tokens — shipped

Semantic design tokens: color, typography, spacing, radius, elevation, motion.

### v0.3 — CSS Tokens MVP — shipped

Manual CSS token implementation and readable token naming.

### v0.4 — Architecture — shipped

Responsibility-based CSS structure, 11 elements, 8 patterns, element acceptance criteria, cascade layers and a single package entry point.

### v0.5 — Templates and Theming — shipped

Two-tier token model, system and explicit dark colour scheme, forced-colors handling, and a WCAG 2.2 AA contrast baseline verified in CI.

Five page-level templates with acceptance criteria, enforced in CI.

### v0.6 — HostCMS — next

HostCMS integration guidelines and reference implementation.

### v0.7 — CLI

Initial validation tooling.

### v0.8 — Knowledge

Structured knowledge base and validation records.

### v0.9 — Beta

Stabilization before production release.

### v1.0 — Production

Stable UVDL release suitable for production projects.

## Change Types

### Major

Breaking changes to terminology, architecture, token model, or component contracts.

### Minor

New stable features, tokens, patterns, templates, or validated knowledge.

### Patch

Clarifications, typo fixes, documentation improvements, non-breaking corrections.

## Stability Rule

Before v1.0, Core may change, but every significant change must be documented.

After v1.0, breaking changes require a migration note.
