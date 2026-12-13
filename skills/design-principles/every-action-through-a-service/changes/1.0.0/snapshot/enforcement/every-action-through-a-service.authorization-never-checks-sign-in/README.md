---
type: lookup-reference
title: 'every-action-through-a-service.authorization-never-checks-sign-in: what it checks'
description: 'An authorization service never tests whether anyone is signed in.'
---

# every-action-through-a-service.authorization-never-checks-sign-in

## What it checks

Authorization services contain no check for whether a session or user exists.

## Why

Sign-in is decided once by the route group's middleware; a second test is a rule someone else can forget.
