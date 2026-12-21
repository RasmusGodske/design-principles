---
type: lookup-reference
title: watched-dependencies.direct-dependency-has-record
description: What a mechanical check of the rule watched-dependencies.direct-dependency-has-record, and why it exists.
---

# watched-dependencies.direct-dependency-has-record

Every direct dependency has a record of why it is there and that it was checked before it was added.

## What it checks

Is there one record per direct dependency, and does a check compare the records with the real list of direct dependencies in both directions (a dependency without a record fails; a record without a dependency fails)?

## Why

A dependency nobody can explain is one nobody dares remove. A record written when it was added is the only moment the alternatives and the license are looked at.
