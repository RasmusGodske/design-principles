---
type: lookup-reference
title: operators-can-look.no-secret-values-shown
description: What a mechanical check of the rule operators-can-look.no-secret-values-shown looks at, and why it exists.
---

# operators-can-look.no-secret-values-shown

Looking shows that a secret exists, never its value.

## What it checks

A test asks for a known secret with that access and gets no value. A second one plants a made-up value as a secret and searches everything the access can read for it.

## Why

A value that can be read by everybody who may look is no longer a secret, and has to be replaced.
