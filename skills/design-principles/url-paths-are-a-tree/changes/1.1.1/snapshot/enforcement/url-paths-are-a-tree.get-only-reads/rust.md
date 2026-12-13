---
type: lookup-reference
title: 'url-paths-are-a-tree.get-only-reads in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# url-paths-are-a-tree.get-only-reads in Rust

A text check: from the route table take each GET handler, then fail when its body mentions a creation, update or deletion service type.
