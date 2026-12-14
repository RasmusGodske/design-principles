---
type: lookup-reference
title: deep-modules.module-name-only-for-faces
description: "is this class the primary public service or the wiring file; if not, why does its name carry the module’s name?"
---

# deep-modules.module-name-only-for-faces

> A class carries its module’s name only when it is the module’s face toward an outsider.

## What it checks

A reviewer asks of each class named after its module: is it the module’s face toward an outsider (the primary public service, the wiring file, a family member’s implementation of the contract)? A published data class or a secondary service is named for what it is. A family member carries the family’s noun in its class, not in its directory.

## Why

A name that encodes a location answers the ownership question before anyone asked it and makes later moves a rename across the codebase.
