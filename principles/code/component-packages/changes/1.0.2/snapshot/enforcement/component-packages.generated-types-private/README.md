---
type: lookup-reference
title: component-packages.generated-types-private
description: The question a reviewer asks about the rule component-packages.generated-types-private, and why it exists.
---

# component-packages.generated-types-private

Generated types needed at run time live in a private folder of the domain package.

## What it checks

A reviewer checks the folder is private, marked as generated, never edited by hand and not imported by the generic package.

## Why

A generic component knows no domain type.
