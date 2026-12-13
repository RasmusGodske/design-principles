---
type: lookup-reference
title: 'every-action-through-a-service.checks-return-action-check in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.checks-return-action-check in Rust

A text check: any `fn may_*` or `fn can_*` whose signature returns `bool` fails; the return type must be the action check type.
