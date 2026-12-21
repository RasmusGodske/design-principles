---
type: lookup-reference
title: 'data-view.handler-is-one-line in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# data-view.handler-is-one-line in Rust

A text check over `src/handlers`: each handler function body is one expression whose callee ends in the data-view name suffix; any `if`, `match` or second `.await` fails with file:line.
