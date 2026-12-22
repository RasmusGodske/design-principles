---
type: lookup-reference
title: nothing-fails-silently.unknown-outcome-is-said
description: The question a reviewer asks about the rule nothing-fails-silently.unknown-outcome-is-said, and why it exists.
---

# nothing-fails-silently.unknown-outcome-is-said

An outcome that cannot be known is reported as unknown.

## What it checks

Look at timeouts, dropped connections and answers that cannot be read. Are they told apart from a refusal, or do they all end as "failed"?

## Why

An unanswered request may well have been carried out; calling it failed hides that somebody has to look.
