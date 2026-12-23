---
type: lookup-reference
title: shells-and-page-layouts.picked-from-the-list
description: What a mechanical check of the rule shells-and-page-layouts.picked-from-the-list looks at, and why it exists.
---

# shells-and-page-layouts.picked-from-the-list

A page's shell and page layout are picked from the project's own list.

## What it checks

The list is one folder of shells and one of page layouts, or a file that names them, those that belong to one module included. A script checks that what a page names is on it. That says the choice is a known one, not that it is the right one: for a new page, a reviewer holds the page against the guides and asks whether this is the page layout they point to.

## Why

A page layout that is not on the list has no guide, and nobody decided it. One that is on the list and wrong for the page passes every script, so the choice itself needs a reader.
