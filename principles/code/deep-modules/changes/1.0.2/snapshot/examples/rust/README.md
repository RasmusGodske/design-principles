---
type: binding-rule
title: Rust framework examples for Deep Modules
description: How the deep-modules roles map onto a Rust web application - src/modules/, a module's root file and public/ as the surface, handlers as entry points, and checks that keep the boundary.
---

# Rust framework examples for Deep Modules

The [Deep Modules](../../README.md) convention names **roles**. These examples say what each role is called in a Rust web application (a Cargo crate), and how to keep the boundary honest. Everything the principle says still applies.

## Role → Rust

| Role (neutral name) | Rust |
|---|---|
| Modules root | `src/modules/` |
| Module | a folder with `mod.rs` and a `README.md` |
| Public surface | `public/` (a submodule), re-exported from `mod.rs`; everything else is private to the module |
| Internal services | `services/` |
| Persistence | `models/` |
| Entry points | `handlers/` split by kind of entry (`web/`, `api/`, `webhooks/`), one handler per file |
| Sub-modules and families | `modules/` inside the module |
| Wiring | registration functions called from the application's start-up, not a file per module |
| Junk drawers | `helpers/`, `utils/`, `common/` forbidden |

```
src/modules/billing/
├── mod.rs                    ← declares the folders, re-exports public/
├── README.md
├── public/
│   ├── services/             ← what other modules may call
│   └── data/                 ← data classes other modules may use
├── services/
├── models/
├── handlers/
│   ├── web/
│   └── api/
└── modules/                  ← sub-modules and family modules
```

## Visibility

Rust has module-level visibility, so use it: a module's inside is `pub(super)` or private, and only what `public/` re-exports is `pub`. Another module can then not even name the inside. Where a crate-wide `pub(crate)` is used instead, the boundary is only a convention, and a check has to carry it.

## Checks

Small checks over `src/` that fail with a file and line (a script that reads the files, or a `syn`-based test): other modules import only a module's root or `public/`; a module root holds only `mod.rs`, `README.md` and the reserved folders; each role folder holds only its kind, one public type per file named after the file; no `helpers/`-style folder. See the deep-modules enforcement guides for each rule's `rust.md`.
