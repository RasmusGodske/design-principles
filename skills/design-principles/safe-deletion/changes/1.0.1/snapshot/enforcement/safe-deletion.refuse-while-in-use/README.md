---
type: lookup-reference
title: safe-deletion.refuse-while-in-use
description: What the check looks at for the rule "A remove action is refused while anything live refers to the thing."
---

# safe-deletion.refuse-while-in-use

> A remove action is refused while anything live refers to the thing.

## What it checks

For each kind of thing with a remove action, a test creates something live that refers to it and asserts the removal is refused and the thing is untouched.

## Why

Deleting something in use breaks it or silently changes its result, and users cannot know what depends on what.
