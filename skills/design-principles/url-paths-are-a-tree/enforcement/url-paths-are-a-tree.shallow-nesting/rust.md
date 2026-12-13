---
type: lookup-reference
title: 'url-paths-are-a-tree.shallow-nesting in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# url-paths-are-a-tree.shallow-nesting in Rust

The same check over the route table: a path with two `{...}` parameters passes only when every parameter after the first starts with `scoped_`.
