---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-mirrors-the-service in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.on-behalf-mirrors-the-service in Rust

A folder-listing check: each `x_on_behalf` file has a matching `x` file in the base folder, and its imports include that one and no sibling action.
