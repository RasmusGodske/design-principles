---
type: lookup-reference
title: 'url-paths-are-a-tree.only-access-segments-under-area in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# url-paths-are-a-tree.only-access-segments-under-area in Rust

A route-list test with the access segments in one constant array; any route whose segment after the area is not in it, and not on the short public-root list, fails.
