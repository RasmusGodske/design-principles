---
type: lookup-reference
title: 'every-action-through-a-service.authorization-never-checks-sign-in in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# every-action-through-a-service.authorization-never-checks-sign-in in Rust

A text check over the authorization files: no mention of session, sign-in or the word `authenticated`; the actor parameter is always present, never optional.
