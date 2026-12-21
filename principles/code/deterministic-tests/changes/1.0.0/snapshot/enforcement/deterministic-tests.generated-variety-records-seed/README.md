---
type: lookup-reference
title: deterministic-tests.generated-variety-records-seed
description: The question a reviewer asks about the rule deterministic-tests.generated-variety-records-seed, and why it exists.
---

# deterministic-tests.generated-variety-records-seed

A test that explores many generated inputs records the seed it used so a failure can be replayed.

## What it checks

A reviewer checks exploratory tests put the seed in the failure message.

## Why

Variety is valuable only if any failure can be reproduced exactly.
