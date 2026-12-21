---
type: lookup-reference
title: protected-sensitive-data.decrypted-value-stays-out-of-logs
description: The question a reviewer asks about the rule protected-sensitive-data.decrypted-value-stays-out-of-logs, and why it exists.
---

# protected-sensitive-data.decrypted-value-stays-out-of-logs

A decrypted value never appears in logs, error reports or caches.

## What it checks

A test that stores a recognisable fake value, reads it, forces an error, and searches the log output, the captured error report and the cache for it.

## Why

A decrypted value travels further than the stored one did.
