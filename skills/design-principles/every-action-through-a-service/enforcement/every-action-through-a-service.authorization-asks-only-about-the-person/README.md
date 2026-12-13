---
type: lookup-reference
title: 'every-action-through-a-service.authorization-asks-only-about-the-person: what it checks'
description: 'An authorization service answers only about the person acting, and asks other modules'' query services for facts it needs.'
---

# every-action-through-a-service.authorization-asks-only-about-the-person

## What it checks

Would this rule still hold if no person were involved? Then it is a business rule that belongs in the action's own service.

## Why

A rule only in the authorization service can be broken by a job that does not go through it.
