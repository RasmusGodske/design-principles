---
type: lookup-reference
title: 'every-action-through-a-service.base-services-do-not-authorize in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.base-services-do-not-authorize in Rust

A text check over the base-service folder: no import of the authorization module and no call to a function named `may_*`. A base service that records the actor for audit may take it as a parameter; it just never decides on it.
