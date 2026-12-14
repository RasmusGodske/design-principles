---
type: lookup-reference
title: deep-modules.no-vague-names
description: "a class whose name ends in Manager, Helper or Util fails"
---

# deep-modules.no-vague-names

> No class is named with Manager, Helper or Util.

## What it checks

Fails on any class or type name ending in one of the words that describe nothing.

## Why

These words say a thing exists, never what it does; the name has to say what the class does so the placement question can be answered.
