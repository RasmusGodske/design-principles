---
type: lookup-reference
title: deep-modules.tests-mirror-modules
description: "a test file whose path does not mirror an existing source path under the modules root fails"
---

# deep-modules.tests-mirror-modules

> A test lives at its subject’s source path with the test root substituted, keeping the modules segment.

## What it checks

For each test file under the module part of the test root, the corresponding source path (test root replaced by source root, Test suffix removed) exists.

## Why

Placement of a test never needs a discussion when the source path already decides it, and filtering by path then selects one module at every tier.
