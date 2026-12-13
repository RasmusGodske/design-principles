---
type: lookup-reference
title: 'every-action-through-a-service.entry-points-call-services in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.entry-points-call-services in Rust

A text check over `src/handlers`, `src/jobs` and `src/listeners`: no import from the model or database modules; only service modules. Fails with file:line.
