---
type: lookup-reference
title: shells-and-page-layouts.page-layout-does-not-know-its-shell
description: What a mechanical check of the rule shells-and-page-layouts.page-layout-does-not-know-its-shell looks at, and why it exists.
---

# shells-and-page-layouts.page-layout-does-not-know-its-shell

A page layout doesn't know which shell it's in.

## What it checks

A lint over the page layouts: none of them imports a shell, reads which shell is around it, or asks which part of the system it is in from the address. What differs between places is given to it by the page.

## Why

A page layout that knows one shell works only there. Moving it, or showing it alone in a test or a guide, breaks it.
