---
type: lookup-reference
title: 'url-paths-are-a-tree.middleware-applied-only-at-prefix in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# url-paths-are-a-tree.middleware-applied-only-at-prefix in Rust

A text check over `src/`: layer and nest calls (`.layer(`, `.route_layer(`, `.nest(`) may appear only in the routes barrel under `src/routes/`, never in a module.
