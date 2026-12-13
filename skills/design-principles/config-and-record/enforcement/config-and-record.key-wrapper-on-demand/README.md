---
type: lookup-reference
title: config-and-record.key-wrapper-on-demand
description: The question a reviewer asks for the rule "A Config's stored key is attached through a wrapper built only when a caller needs it."
---

# config-and-record.key-wrapper-on-demand

> A Config's stored key is attached through a wrapper built only when a caller needs it.

## What it checks

Where a wrapper pairs a Config with its stored key, name the consumer that needs the key. If there is none, the wrapper is speculative.

## Why

The wrapper exists because the key is separable from the identity; building it everywhere spreads storage detail through code that never needed it.
