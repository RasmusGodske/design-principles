---
type: lookup-reference
title: safe-maintenance-mode.outside-is-told-to-try-again
description: What a mechanical check of the rule safe-maintenance-mode.outside-is-told-to-try-again looks at, and why it exists.
---

# safe-maintenance-mode.outside-is-told-to-try-again

While the switch is on, whatever arrives from outside is answered with "try again later".

## What it checks

Each address other systems send to is called with the switch on. The answer is one the sender repeats on: for the web, status 503, with a time to come back.

## Why

A message that is answered with "received" and then dropped is lost, and nobody is told.
