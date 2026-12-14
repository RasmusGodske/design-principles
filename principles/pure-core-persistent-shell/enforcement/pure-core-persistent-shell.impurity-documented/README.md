---
type: lookup-reference
title: pure-core-persistent-shell.impurity-documented
description: "is each remaining impurity listed in the module’s docs, with reason, consequence and exit condition?"
---

# pure-core-persistent-shell.impurity-documented

> Every accepted impurity is documented with its reason, the consequence for callers and what would remove it.

## What it checks

A reviewer asks: is the impurity written down, is it handled at the sandbox boundary (stub, reject or warn), and does it name what would have to exist for it to go?

## Why

The rule is never silently impure; an impurity that is documented is a debt with a destination.
