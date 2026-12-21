---
type: lookup-reference
title: mistakes-are-hard-to-make.shows-expected
description: What a mechanical check of the rule mistakes-are-hard-to-make.shows-expected looks at, and why it exists.
---

# mistakes-are-hard-to-make.shows-expected

Every free-text field shows what a valid value looks like before anything is typed.

## What it checks

Every use of the shared text field passes a hint, a placeholder, or both. A use with neither fails. Whether the example is a good one is for review.

## Why

An empty field with only a label leaves the person to guess the format, and a wrong guess is found only when the server refuses it.
