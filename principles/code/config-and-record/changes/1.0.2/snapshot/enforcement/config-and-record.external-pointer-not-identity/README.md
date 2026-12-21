---
type: lookup-reference
title: config-and-record.external-pointer-not-identity
description: The question a reviewer asks for the rule "An external-origin pointer is kept as a separate attribute and never serves as an entity's identity."
---

# config-and-record.external-pointer-not-identity

> An external-origin pointer is kept as a separate attribute and never serves as an entity's identity.

## What it checks

Is a source system's id used as the entity's identity or as its reference in contracts? It should be an attribute that only points back at the source.

## Why

Such a pointer only means something to its source system, so it never makes a Record portable or turns it into a Config.
