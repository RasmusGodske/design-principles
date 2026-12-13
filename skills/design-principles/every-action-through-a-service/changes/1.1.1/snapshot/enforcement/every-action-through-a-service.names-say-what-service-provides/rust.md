---
type: lookup-reference
title: 'every-action-through-a-service.names-say-what-service-provides in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.names-say-what-service-provides in Rust

A file-name check over the services folder: names must match `*_creation`, `*_update`, `*_deletion`, `*_query`, `*_on_behalf` or an action word; `manager`, `helper`, `util` and a bare `<entity>` fail.
