---
type: lookup-reference
title: decide-once.page-points-to-its-decisions
description: What a check of the rule decide-once.page-points-to-its-decisions looks at, and why it exists.
---

# decide-once.page-points-to-its-decisions

A page or shared component points, by key, to every UX decision it rests on.

## What it checks

Every key that a page or shared component points to is on the list. Where a shared component is the answer to a question, using it without saying which situation it is for fails. Pages that do not point to theirs yet are on a list that only gets shorter. What a page left out without using such a component is for a reviewer.

## Why

Pointing is what makes a change findable. A pointer to a key that does not exist finds nothing, and looks as if it did.
