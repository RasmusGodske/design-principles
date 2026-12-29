---
type: lookup-reference
title: nothing-is-exposed-by-accident.systems-have-own-accounts
description: The question a reviewer asks about the rule nothing-is-exposed-by-accident.systems-have-own-accounts, and why it exists.
---

# nothing-is-exposed-by-accident.systems-have-own-accounts

A system that calls another has an account of its own.

## What it checks

For each system that calls another: which account does it use? Is it made for that system alone, does its name say so, and is it on the list of what may reach what? Look for an account of a person in the settings of a system, and for one that is used from two places.

## Why

A system that uses a person's account stops working when that person leaves, and until then everything it does looks like that person's work. If five systems share one, it cannot be taken away from the one that was broken into.
