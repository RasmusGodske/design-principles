---
type: lookup-reference
title: pure-core-persistent-shell.core-reads-nothing
description: "a core that issues a query, a lazy relation load or a call to a global during a run fails"
---

# pure-core-persistent-shell.core-reads-nothing

> A pure core reads nothing it was not given as an argument.

## What it checks

Runs the core under a query log (or a fake that fails on any read) and asserts zero queries; a static check also bans model access and ambient state inside it.

## Why

A hidden read cannot run on fictional input and hides part of the core’s input contract.
