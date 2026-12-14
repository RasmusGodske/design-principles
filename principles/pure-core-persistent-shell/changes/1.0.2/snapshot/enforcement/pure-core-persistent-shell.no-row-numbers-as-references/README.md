---
type: lookup-reference
title: pure-core-persistent-shell.no-row-numbers-as-references
description: "does any core input or result say “source: 4182”, a number that only resolves in one database?"
---

# pure-core-persistent-shell.no-row-numbers-as-references

> A core’s input and output refer to things by authored key or opaque handle, never by row number.

## What it checks

A reviewer reads the data classes a core takes and returns: are references authored keys or opaque handles? Which identifier to use is the config and record principle’s subject.

## Why

A row number makes a configuration or result unportable, and the core can no longer run on exported or hand-built input.
