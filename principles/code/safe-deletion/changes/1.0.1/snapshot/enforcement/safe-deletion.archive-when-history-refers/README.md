---
type: lookup-reference
title: safe-deletion.archive-when-history-refers
description: What the check looks at for the rule "A thing that only history refers to is archived, not deleted."
---

# safe-deletion.archive-when-history-refers

> A thing that only history refers to is archived, not deleted.

## What it checks

A test creates history (an invoice line, a payout, a stored value) that refers to the thing, removes it, and asserts the row still exists in an archived state and the history still resolves.

## Why

History does not change, but someone will need to understand it later.
