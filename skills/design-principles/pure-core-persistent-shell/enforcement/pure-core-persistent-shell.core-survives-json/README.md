---
type: lookup-reference
title: pure-core-persistent-shell.core-survives-json
description: "a core whose result changes after its input is passed through JSON fails"
---

# pure-core-persistent-shell.core-survives-json

> The whole input of a core can be serialised to JSON and gives the same result when read back.

## What it checks

For each core, a test builds an input, serialises it, reads it back, runs both and compares the results.

## Why

Anything that breaks is a hidden dependency: a model id that does not exist elsewhere, a connection that is not open.
