---
type: lookup-reference
title: deep-modules.dependencies-declared
description: "an import of another module that its README does not declare (path and description) fails; a baseline of existing gaps only shrinks"
---

# deep-modules.dependencies-declared

> Every cross-module import is declared, with a description, in the importing module’s README.

## What it checks

Reads each module’s README frontmatter (depends_on with paths and a description), resolves every import its own direct files make into another module, and fails on any not covered. Default deny; no inheritance between parent and child.

## Why

Prose drifts from code unnoticed; declaring the contract in frontmatter and checking it turns that drift into a failure in the same turn.
