---
type: lookup-reference
title: deep-modules.support-under-support
description: "a support module outside support, or directly under it without a group, or in a group other than runtime, testing or development, fails"
---

# deep-modules.support-under-support

> Every support module lives under the one support module, in the group for when it is needed.

## What it checks

The support module holds only the closed list of groups, and every support module sits in exactly one of them.

## Why

Under one parent the domains read as the product and the toolbox reads as the toolbox; groups keep two neighbours related.
