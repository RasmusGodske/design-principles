---
description: One rule that said two things is split; a new rule key.
---

## What changed

`documentation-placement.generated-docs-marked` now only says a generated document is marked; keeping generated documents apart from hand-written ones is the new rule `documentation-placement.generated-docs-kept-apart`. `documentation-placement.altitude-by-knowledge` is reworded to the placements of behavior, intent and constraints and of a local why; that self-evident code gets no doc-comment is the new rule `documentation-placement.self-evident-code-undocumented`.

## Why

Marking a document and keeping it in its own area are two checks.

## How to migrate

Add `design-principle-coverage/<principle>/<key>.md` (see the repository's docs) for `documentation-placement.generated-docs-kept-apart` and one for `documentation-placement.self-evident-code-undocumented`.

## How to enforce

A script finds hand-written files in the generated area and marked documents outside it.
