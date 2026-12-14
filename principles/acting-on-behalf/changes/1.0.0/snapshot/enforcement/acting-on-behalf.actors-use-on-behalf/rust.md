---
type: lookup-reference
title: 'acting-on-behalf.actors-use-on-behalf in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# acting-on-behalf.actors-use-on-behalf in Rust

A text check over `src/handlers`, `src/jobs` and `src/commands`: any import from the base-service folder fails unless the file is listed in an allowlist file whose every entry carries a reason.
