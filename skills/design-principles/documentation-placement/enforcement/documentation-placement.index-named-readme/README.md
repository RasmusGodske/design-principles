---
type: lookup-reference
title: documentation-placement.index-named-readme
description: What a mechanical check of the rule documentation-placement.index-named-readme, and why it exists.
---

# documentation-placement.index-named-readme

Index documents are named README.md, except inside the subtree of a tool that forces another name.

## What it checks

No file named like an entry point (index, NOTES, STATUS) stands in for a directory's README outside a configured tool subtree.

## Why

Predictability of the entry point; a stray name makes two nodes compete for it.

## Per stack

- [Script](./script.md)
