---
type: lookup-reference
title: every-secret-has-its-place.can-be-opened-when-needed-back
description: The question a reviewer asks about the rule every-secret-has-its-place.can-be-opened-when-needed-back, and why it exists.
---

# every-secret-has-its-place.can-be-opened-when-needed-back

A secret that may be needed back is kept outside the running system, where a person can open it.

## What it checks

For each secret that is added: if it vanished today, could the system just make a new one? If not, does it lie in the store, can a person open it there, and does the store survive the loss of everything that runs? A key that scrambles stored data is always of this kind.

## Why

It is found out on the day everything is built again. Then the data is there, and nobody can read it.
