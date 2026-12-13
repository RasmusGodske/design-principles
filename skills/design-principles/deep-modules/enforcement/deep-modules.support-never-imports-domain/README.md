---
type: lookup-reference
title: deep-modules.support-never-imports-domain
description: "an import from a support module into a domain module fails"
---

# deep-modules.support-never-imports-domain

> No support module imports a domain module.

## What it checks

Support code may use other support code only; any import from the support module into a top-level module that is not support fails.

## Why

Support is generic by construction; the moment it needs a domain’s words it belongs inside that domain.
