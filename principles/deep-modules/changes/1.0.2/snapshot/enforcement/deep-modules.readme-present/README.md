---
type: lookup-reference
title: deep-modules.readme-present
description: "a module directory without a README.md fails"
---

# deep-modules.readme-present

> Every module has a README.md.

## What it checks

For every directory at any depth of the modules root (including those under a nested modules folder) a README.md exists.

## Why

The README is where a module says what it hides and, in some projects, declares its dependencies; a module without one cannot be reviewed against its own promise.
