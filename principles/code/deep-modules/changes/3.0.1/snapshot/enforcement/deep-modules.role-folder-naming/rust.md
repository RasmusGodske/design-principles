---
type: lookup-reference
title: 'deep-modules.role-folder-naming in Rust'
description: 'Where the role folders are in a Rust module tree and what their suffixes are; the check itself is in the README.'
status: carried-by-readme
---

# deep-modules.role-folder-naming in Rust

The check is the one in the README: a file-name check over the role folders, no parsing.

## In this stack

- Role folders sit in each module under `src/modules/<module>/`: `services/` (suffix `_service`), `views/` (suffix `_view_data`), `data_views/` (suffix `_data_view`); `models/`, `data/`, `events/`, `jobs/`, `commands/` and `middleware/` have no suffix, and the file is named after its one public type in snake case.
- A nested module lives under `modules/` inside its parent; the check treats each module's own role folders and skips the nested ones, which have their own.
- Files to skip: `mod.rs` and `README.md`.
- Where to run it: a script over the directory listing in CI; no Rust parser is needed for the suffix. One public type per file, named after the file, is the optional second step and does need one.
