---
type: lookup-reference
title: operators-can-look.each-operator-has-own-access
description: The question a reviewer asks about the rule operators-can-look.each-operator-has-own-access, and why it exists.
---

# operators-can-look.each-operator-has-own-access

Each operator has their own access, never a shared one.

## What it checks

The list of who can look names one person or one agent per access, and the record of who asked shows those names.

## Why

With a shared key nobody can tell who looked, and taking it from one takes it from all.
