---
type: lookup-reference
title: 'safe-deletion.archive-when-history-refers in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# safe-deletion.archive-when-history-refers in Laravel

## The idea

The rule's own check, as the README says: A test creates history (an invoice line, a payout, a stored value) that refers to the thing, removes it, and asserts the row still exists in an archived state and the history still resolves.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
