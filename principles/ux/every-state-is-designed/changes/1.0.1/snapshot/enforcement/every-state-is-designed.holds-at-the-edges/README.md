---
type: lookup-reference
title: every-state-is-designed.holds-at-the-edges
description: The questions a reviewer asks about the rule every-state-is-designed.holds-at-the-edges, and why it exists.
---

# every-state-is-designed.holds-at-the-edges

A page or component keeps working with long values and with many items.

## What it checks

A reviewer opens the page with very long values (a name of a hundred characters, a ten-digit number) and with very many items (a thousand rows), at each size the page is used at, and asks: does anything overflow, overlap or break the layout? Is a long value shortened on purpose, with the full value reachable? Does a long list have pages, search, groups, or a few with a way to see all?

## Why

Builders test with a handful of tidy items. Real data is longer and larger, and a page that breaks on it is broken for the people who use it most.
