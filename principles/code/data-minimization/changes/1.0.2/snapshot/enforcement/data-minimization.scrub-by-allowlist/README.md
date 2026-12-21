---
type: lookup-reference
title: data-minimization.scrub-by-allowlist
description: What the check looks at for the rule "A scrubbing or filtering mechanism keeps fields on an allowlist and scrambles or drops every other field."
---

# data-minimization.scrub-by-allowlist

> A scrubbing or filtering mechanism keeps fields on an allowlist and scrambles or drops every other field.

## What it checks

A test passes a payload with a made-up extra field through the scrubber and asserts the field does not survive in clear.

## Why

A fail-open scrubber passes tomorrow's new field silently, and the leak is found by accident months later.
