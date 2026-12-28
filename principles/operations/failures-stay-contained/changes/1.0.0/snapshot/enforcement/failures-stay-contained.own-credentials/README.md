---
type: lookup-reference
title: failures-stay-contained.own-credentials
description: What a mechanical check of the rule failures-stay-contained.own-credentials looks at, and why it exists.
---

# failures-stay-contained.own-credentials

The credentials of one system open nothing that belongs to another.

## What it checks

With the credentials that a system runs with, reading a secret, a setting or a row that belongs to another system is refused. No credential is used by two systems.

## Why

The network wall does not help when the password works for both.
