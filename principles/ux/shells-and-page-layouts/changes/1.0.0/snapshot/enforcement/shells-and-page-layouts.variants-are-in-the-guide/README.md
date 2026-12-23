---
type: lookup-reference
title: shells-and-page-layouts.variants-are-in-the-guide
description: What a mechanical check of the rule shells-and-page-layouts.variants-are-in-the-guide looks at, and why it exists.
---

# shells-and-page-layouts.variants-are-in-the-guide

All variants of a page layout are described in its guide.

## What it checks

A script reads the names of the variants from the page layout and looks for each one in its guide. A name the guide does not have fails, and so does a variant in the guide that is gone from the page layout.

## Why

A variant that is not in the guide is found by reading code, so the next builder makes another one like it.
