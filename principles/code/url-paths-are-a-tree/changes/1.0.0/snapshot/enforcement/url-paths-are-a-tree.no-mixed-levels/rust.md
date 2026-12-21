---
type: lookup-reference
title: 'url-paths-are-a-tree.no-mixed-levels in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# url-paths-are-a-tree.no-mixed-levels in Rust

The same grouping over the route list: for every path prefix, collect the kinds of the next segment (fixed word, parameter, `create`) and fail when a parameter and a fixed word other than `create` coexist.
