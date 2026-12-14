---
type: lookup-reference
title: detachable-domain.stable-cross-domain-references
description: "does anything stored or passed across a domain boundary use a local autoincrement id or an external system’s id as its own?"
---

# detachable-domain.stable-cross-domain-references

> A reference that crosses a domain boundary is a stable, environment-independent identifier, never a local row id.

## What it checks

A reviewer asks of each cross-domain reference: is it a stable identifier (an authored key or a minted id), and does the logic pass it through without dereferencing it? Local ids are fine inside one domain.

## Why

Domains may later not share a database or an id space; the identity guidance itself lives in the config and record principle.
