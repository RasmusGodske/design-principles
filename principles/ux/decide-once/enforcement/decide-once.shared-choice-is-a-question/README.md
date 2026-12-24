---
type: lookup-reference
title: decide-once.shared-choice-is-a-question
description: What a check of the rule decide-once.shared-choice-is-a-question looks at, and why it exists.
---

# decide-once.shared-choice-is-a-question

A choice about what a person sees or does that more than one page will face is a question on the project's own list of UX decisions.

## What it checks

A reviewer looks at what a change adds to a page and asks of each choice: will the next page face this too? If it will, it is on the list. Two pages in the same change that solve one thing in two ways are the clearest sign.

## Why

This is the rule that keeps the list from staying empty. A script can check what is on the list, never what is missing from it.
