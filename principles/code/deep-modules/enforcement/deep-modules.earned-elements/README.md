---
type: lookup-reference
title: deep-modules.earned-elements
description: "what gets worse if this optional element is inlined back into its parent?"
---

# deep-modules.earned-elements

> Every optional structural element (internal services, wiring file, contract, sub-module, family) is justified by the deletion test.

## What it checks

A reviewer asks: if this optional element were inlined, would the parent get noticeably worse? An empty wiring file, a helper one method long, an internal services folder with nothing to hide fail.

## Why

Speculative structure is ceremony; the default for each optional element is absent.
