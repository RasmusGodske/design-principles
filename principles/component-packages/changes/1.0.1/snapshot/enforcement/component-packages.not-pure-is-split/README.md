---
type: lookup-reference
title: component-packages.not-pure-is-split
description: The question a reviewer asks about the rule component-packages.not-pure-is-split, and why it exists.
---

# component-packages.not-pure-is-split

A component that touches the server is split into a pure part in a package and a thin connected twin.

## What it checks

A reviewer checks a file with requests, routing or page-data reads has its pure part in a package and its twin only wrapping it.

## Why

The pure part is what has a page and fixtures; the twin owns the server.
