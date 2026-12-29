---
type: lookup-reference
title: 'url-paths-are-a-tree.api-version-in-path: what it checks'
description: 'A public API carries its version in the path.'
---

# url-paths-are-a-tree.api-version-in-path

## What it checks

Every route under the public API prefix has a version segment (`v1`, `v2`) right after the prefix.

## Why

An API can then change without breaking the clients built against the old one.
