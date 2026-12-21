---
type: lookup-reference
title: safe-deletion.never-offer-a-failing-action
description: The question a reviewer asks for the rule "The interface never offers a removal that will then fail."
---

# safe-deletion.never-offer-a-failing-action

> The interface never offers a removal that will then fail.

## What it checks

Does the screen show the action that applies to this item, and explain ("Has invoices, archive it instead") when the other is unavailable?

## Why

Offering delete and then failing teaches users the system is unpredictable.
