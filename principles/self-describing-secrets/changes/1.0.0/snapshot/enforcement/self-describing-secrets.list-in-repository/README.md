---
type: lookup-reference
title: self-describing-secrets.list-in-repository
description: What a mechanical check of the rule self-describing-secrets.list-in-repository, and why it exists.
---

# self-describing-secrets.list-in-repository

The repository holds a list of every secret and setup value the project needs, with no values, one keyed entry each.

## What it checks

Is there a list file in the repository, with one keyed entry per item, and no entry holding anything that looks like a value?

## Why

The list is the map a stranger starts from; a value in it turns the map into a leak.
