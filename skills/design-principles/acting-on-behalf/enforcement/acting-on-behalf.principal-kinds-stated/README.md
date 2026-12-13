---
type: lookup-reference
title: 'acting-on-behalf.principal-kinds-stated: what it checks'
description: 'Each on-behalf service states which kinds of principal it supports and refuses the others loudly.'
---

# acting-on-behalf.principal-kinds-stated

## What it checks

Does the first line of this on-behalf service say which kinds of principal it supports, and does an unsupported kind fail instead of slipping through?

## Why

A job asking for an action that only makes sense for a person should fail, not be treated as permitted by default.
