---
type: lookup-reference
title: every-secret-has-its-place.only-the-first-key-by-hand
description: What a mechanical check of the rule every-secret-has-its-place.only-the-first-key-by-hand looks at, and why it exists.
---

# every-secret-has-its-place.only-the-first-key-by-hand

The key to the store is the only secret that is handed over by hand.

## What it checks

In the running system a secret is made only by the part that fetches from the store, or by the system itself. A secret that a person makes by hand is refused, except the one that is named as the first key.

## Why

A secret that was typed in by hand is in no list and in no store. It is missed when the system is built again.

## A breach, and the known exceptions

Any secret made by hand under another name. In an emergency it may be needed, and then it is in the store the same day.

## The baseline

Compare what is there with what the store and the repository name. The rest is put into the store, or removed.

## Proving the check works

Make a secret by hand in a space: refused. Make the first key: allowed. Then change a secret in the store: it must still arrive, or the policy keeps the right one out too.
