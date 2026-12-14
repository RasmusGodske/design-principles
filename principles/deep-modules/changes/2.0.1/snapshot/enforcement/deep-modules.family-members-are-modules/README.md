---
type: lookup-reference
title: deep-modules.family-members-are-modules
description: "is each member a module under the family module, even a one-class member, with the family named in the singular?"
---

# deep-modules.family-members-are-modules

> Every member of a family is a module under the family module, whatever its size.

## What it checks

A reviewer asks: is there a family module named after the family in the singular, holding the contract, the shared code and the table, with every member a module under its modules folder? A loose class beside modules, or a member at a module root, fails. A family of one is not yet a family.

## Why

A rule with no exceptions needs no judgment; the deletion test is applied to the family as a whole.
