---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-checks-then-delegates in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.on-behalf-checks-then-delegates in Rust

A text check over the on-behalf folder: allowed imports are the guarded service, the module's authorization module and the action-check type; any other import fails with file:line.
