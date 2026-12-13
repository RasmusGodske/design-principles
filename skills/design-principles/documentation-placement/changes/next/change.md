---
description: One rule that said two things is split; a new rule key.
---

## What changed

`documentation-placement.generated-docs-marked` now only says a generated document is marked; keeping generated documents apart from hand-written ones is the new rule `documentation-placement.generated-docs-kept-apart`. `documentation-placement.altitude-by-knowledge` is reworded to one claim.

## Why

Marking a document and keeping it in its own area are two checks.

## How to migrate

Add a coverage entry for `documentation-placement.generated-docs-kept-apart`.

## How to enforce

A script finds hand-written files in the generated area and marked documents outside it.
