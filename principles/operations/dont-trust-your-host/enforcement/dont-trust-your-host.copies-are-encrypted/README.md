---
type: lookup-reference
title: dont-trust-your-host.copies-are-encrypted
description: How the rule dont-trust-your-host.copies-are-encrypted can be checked, and why it is worth it.
---

# dont-trust-your-host.copies-are-encrypted

A copy of the data is encrypted before it leaves the system.

## What it checks

The newest copy in the outside store is fetched with nothing but access to the store. A word that is known to be in the data, planted for this, must not be found in it, also after unpacking.

## Why

A backup is the whole system in one file, kept for months at somebody else's place. Encryption that the store does by itself, with its own key, does not count here: whoever gets into the store gets it opened.
