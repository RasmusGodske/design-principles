---
type: lookup-reference
title: 'every-action-through-a-service.actor-actions-through-on-behalf in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.actor-actions-through-on-behalf in Rust

A text check over handler and tool endpoint files: imports from `services/` are allowed only from the `on_behalf` folders; jobs that nobody triggered are listed as exceptions with a reason.
