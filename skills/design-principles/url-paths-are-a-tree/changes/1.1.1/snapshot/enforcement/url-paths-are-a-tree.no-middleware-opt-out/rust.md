---
type: lookup-reference
title: 'url-paths-are-a-tree.no-middleware-opt-out in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# url-paths-are-a-tree.no-middleware-opt-out in Rust

A text check: the opt-out spelling of the web framework in use (a method that removes layers, or a route registered outside its group's layer) does not occur in `src/`; one grep with file:line output is enough.
