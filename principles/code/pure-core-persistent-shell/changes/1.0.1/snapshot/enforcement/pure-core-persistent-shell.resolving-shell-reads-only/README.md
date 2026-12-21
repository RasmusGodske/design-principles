---
type: lookup-reference
title: pure-core-persistent-shell.resolving-shell-reads-only
description: "does the code that resolves input also write, dispatch or change anything?"
---

# pure-core-persistent-shell.resolving-shell-reads-only

> The shell that gathers a core’s input only reads.

## What it checks

A reviewer asks: is everything the core needs resolved first, with reads only, and passed in, with no write before the core has run?

## Why

If resolving writes, the sandbox and shadow run are no longer free of side effects.
