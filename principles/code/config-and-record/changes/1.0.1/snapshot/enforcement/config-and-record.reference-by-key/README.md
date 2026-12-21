---
type: lookup-reference
title: config-and-record.reference-by-key
description: The question a reviewer asks for the rule "A data contract refers to other things by authored key or handle, never by a raw database row number."
---

# config-and-record.reference-by-key

> A data contract refers to other things by authored key or handle, never by a raw database row number.

## What it checks

In each contract (payload, stored document, configuration), does every reference to another thing resolve in any environment where the named thing exists? A bare row number does not.

## Why

Row numbers only resolve in one database, so data referring to them cannot be copied, simulated or reviewed outside it.
