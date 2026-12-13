---
type: lookup-reference
title: 'url-paths-are-a-tree.uniform-middleware-per-prefix in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# url-paths-are-a-tree.uniform-middleware-per-prefix in Rust

A test that walks the registered routes with the layers each carries (the route table is built once, so expose it for tests) and compares each prefix's set with the expected set from one table.
