---
type: lookup-reference
title: every-state-is-designed.errors-actionable
description: The questions a reviewer asks about the rule every-state-is-designed.errors-actionable, and why it exists.
---

# every-state-is-designed.errors-actionable

An error tells the reader, in their words, what did not happen, with the next step from there.

## What it checks

A reviewer makes each action fail, or opens its error state, and reads the message as someone who has never seen the code: does it say what did not happen, and what to do next? Is any word in it a code, an internal name, or text another service sent back?

## Why

An error is the moment a reader is most likely to give up. A message that only the builder understands leaves them stuck, and text passed through from inside the system can leak what it should not.
