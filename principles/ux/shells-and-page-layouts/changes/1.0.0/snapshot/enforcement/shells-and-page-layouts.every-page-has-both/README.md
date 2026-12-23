---
type: lookup-reference
title: shells-and-page-layouts.every-page-has-both
description: What a mechanical check of the rule shells-and-page-layouts.every-page-has-both looks at, and why it exists.
---

# shells-and-page-layouts.every-page-has-both

Every page is one shell and one page layout.

## What it checks

For every page, two things: it names exactly one shell, and its outermost element is exactly one page layout. A page that draws its own frame, or starts with an arrangement of its own, fails. Pages that do so today are written on a list that only gets shorter.

## Why

A page without a page layout puts its title and buttons somewhere new, and the next builder copies it. A list of old pages lets the check start on the first day.
