---
type: lookup-reference
title: any-moment-can-be-restored.built-next-to-the-damaged-one
description: What a mechanical check of the rule any-moment-can-be-restored.built-next-to-the-damaged-one looks at, and why it exists.
---

# any-moment-can-be-restored.built-next-to-the-damaged-one

A restore builds a new database next to the damaged one, never on top of it.

## What it checks

The restore command only ever creates a database under a new name. After a rehearsal the source is unchanged.

## Why

The first moment chosen is often the wrong one, and an overwritten database cannot be asked again.
