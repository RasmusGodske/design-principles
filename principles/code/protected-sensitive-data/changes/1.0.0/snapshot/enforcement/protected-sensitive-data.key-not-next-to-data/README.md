---
type: lookup-reference
title: protected-sensitive-data.key-not-next-to-data
description: The question a reviewer asks about the rule protected-sensitive-data.key-not-next-to-data, and why it exists.
---

# protected-sensitive-data.key-not-next-to-data

The key is never kept in the database, in its backups or in the image the app runs from.

## What it checks

A scan of the schema, a dump, and the built image for the key (or a recognisable fake in its place), failing if found.

## Why

Someone who gets the dump must not get the key with it.
