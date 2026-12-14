---
type: lookup-reference
title: 'every-action-through-a-service.one-authorization-service-per-module in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.one-authorization-service-per-module in Rust

A folder-listing check: each module has one authorization file, and no other file defines a function whose name starts with `may_`.
