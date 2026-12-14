---
type: lookup-reference
title: 'url-paths-are-a-tree.api-version-in-path in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# url-paths-are-a-tree.api-version-in-path in Rust

A route-list test with one regular expression, `^/api/v[0-9]+/`, applied to every path under the public API prefix; protocol paths required by external standards go in a short, commented exception list.
