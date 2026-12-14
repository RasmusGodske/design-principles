---
type: lookup-reference
title: 'url-paths-are-a-tree.only-access-segments-under-area: what it checks'
description: 'Directly under an area sit only access segments, never features.'
---

# url-paths-are-a-tree.only-access-segments-under-area

## What it checks

The segment after the area prefix is one of a short list of access segments (public sign-in, signed-in, administration); a feature word there fails.

## Why

If a public page sits beside a protected one, nothing true can be said about the prefix and nothing can be added to it without an exception.
