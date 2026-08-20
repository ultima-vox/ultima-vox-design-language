# Architecture

**Status:** Draft  
**Version:** 0.4.0 Architecture  
**Last Updated:** 2026-08-20

## Purpose

This document defines the high-level architecture of UVDL.

## Architectural Model

```text
Human
  ↓
Intent
  ↓
Decision
  ↓
Interaction
  ↓
Element
  ↓
Pattern
  ↓
Template
  ↓
Implementation
```

## Repository Layers

Layers marked _planned_ are part of the model but have no directory yet. They appear when there is real content for them, not before.

### Core — present

Stable UVDL specification.

Contains accepted terminology, rules, tokens, component contracts, patterns, and templates.

Lives in `adr/`, `rfc/`, `specs/`, `ontology/` and `packages/css/`.

### Lab — planned

Research space for unvalidated concepts.

Contains ideas such as Design DNA, Design Physics, Intent Engine, and Compiler.

Currently held in `ideas/` as a backlog, per [ADR-001](adr/ADR-001-core-lab-separation.md).

### Experiments — planned

Validation layer.

Contains project-specific experiments and results.

### Knowledge — planned

Validated design knowledge.

Contains conclusions that have evidence but may not yet be formal Core standards.

### Packages — present

Implementation layer.

`packages/css` is the only package today. Future packages may include tokens, CLI, HostCMS integration, and reference components.

### Examples — present

Reference implementations.

`examples/index.html` composes every element and pattern. `mechaniki.ru` is the first planned external example.

## Promotion Path

```text
Lab
  ↓
Experiment
  ↓
Knowledge
  ↓
Core
  ↓
Packages
  ↓
Examples
```

## Stability Rule

Core must remain practical and stable.

Lab may be speculative.

Knowledge must be evidence-based.

Packages must implement Core, not Lab.

## Non-Goal

UVDL does not attempt to replace designers, developers, or researchers.

It exists to improve the quality and repeatability of their decisions.
