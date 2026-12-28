---
type: lookup-reference
title: declared-and-reviewed.hand-changes-are-put-back
description: What a mechanical check of the rule declared-and-reviewed.hand-changes-are-put-back looks at, and why it exists.
---

# declared-and-reviewed.hand-changes-are-put-back

A described thing that was changed by hand is put back, and somebody is told.

## What it checks

A described thing made for the test is changed by hand and another is deleted. Both must be as described again within the time the process looks, and a message about it must arrive.

## Why

The process may be switched off, stuck, or blind to one kind of change, and whoever trusts it does not look.

## A breach, and the known exceptions

The change is still there after two rounds, or it is gone and nobody was told. A system that is left alone during an emergency is an exception for as long as the emergency lasts.

## The baseline

None. It either works or it does not.

## Proving the check works

Switch the process off for the test object, and the check must fail. Switch it on, and it must pass.
