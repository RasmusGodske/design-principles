---
type: lookup-reference
title: protected-sensitive-data.retired-key-kept-for-backups
description: The question a reviewer asks about the rule protected-sensitive-data.retired-key-kept-for-backups, and why it exists.
---

# protected-sensitive-data.retired-key-kept-for-backups

A retired key is kept until the last backup made with it has expired.

## What it checks

A reviewer asks for each retired key: which is the newest backup made with it, and when does it expire?

## Why

A restore from a backup made with it needs it.
