---
type: lookup-reference
title: documentation-placement.altitude-by-knowledge
description: The question a reviewer asks about the rule documentation-placement.altitude-by-knowledge, and why it exists.
---

# documentation-placement.altitude-by-knowledge

Behavior, intent and constraints go in a README, a local why goes in a doc-comment, and self-evident code gets nothing.

## What it checks

A reviewer takes each documented fact and asks: behavior you would dig through code to learn, a local why, or self-evident.

## Why

It tells where a fact goes and guards against documents that restate what the code already says.
