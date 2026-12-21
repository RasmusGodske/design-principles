---
description: The root index of agreements is `working-agreements/README.md`, like every other index; `index.md` is no longer named.
bump: major
---

## What changed

The principle named the root index of agreements `working-agreements/index.md`. Documentation placement says an index is a `README.md` (another name only inside a tool's own subtree), so the two contradicted each other. Documentation placement wins: the root index is `working-agreements/README.md`. The rule texts say "index" and are unchanged; the file name in the guides and examples changes.

## Why

A reader who opens a directory expects its `README.md`. A principle that asks for a different name in one place breaks the convention the other principles teach.

## How to migrate

Rename `working-agreements/index.md` to `working-agreements/README.md` in each repository and fix the links to it (the module READMEs, the coding agent's configuration file if the project has one, any check that reads the old name). The content stays as it is.

## How to enforce

Nothing changes in the rules. A check that reads the root index reads the new name.
