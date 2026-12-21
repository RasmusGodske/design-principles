---
type: lookup-reference
title: explicit-names.method-starts-with-verb
description: What the check looks at for the rule "A method name starts with an action verb followed by what it acts on."
---

# explicit-names.method-starts-with-verb

> A method name starts with an action verb followed by what it acts on.

## What it checks

A rule checks that the first word of each method name is in an agreed list of verbs (get, list, build, create, update, remove, is, has, may, can, ...). The list is part of the project's own vocabulary.

## Why

A bare noun hides whether the method reads, builds, changes or deletes.
