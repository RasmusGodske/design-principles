---
type: lookup-reference
title: config-and-record.record-inline-id
description: The question a reviewer asks for the rule "A Record carries its id inline as a plain field."
---

# config-and-record.record-inline-id

> A Record carries its id inline as a plain field.

## What it checks

Does the Record hold its own id as an ordinary field, with no wrapper separating key from value?

## Why

For a Record the key is the identity, so there is nothing to separate it from.
