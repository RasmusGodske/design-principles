---
type: lookup-reference
title: 'every-action-through-a-service.refusal-reasons-in-one-enum-per-module in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.refusal-reasons-in-one-enum-per-module in Rust

A text check: each module has one enum implementing the refusal-reason trait; a refusal built from a bare string literal outside that enum fails.
