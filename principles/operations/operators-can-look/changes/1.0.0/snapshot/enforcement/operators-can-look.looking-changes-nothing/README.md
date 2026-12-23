---
type: lookup-reference
title: operators-can-look.looking-changes-nothing
description: What a mechanical check of the rule operators-can-look.looking-changes-nothing looks at, and why it exists.
---

# operators-can-look.looking-changes-nothing

The access for looking cannot change anything.

## What it checks

A test tries to change, delete and start something with that access, and to open a shell, and each must be refused.

## Why

It can only be given freely, to agents too, when nothing can go wrong with it.
