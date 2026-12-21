---
type: lookup-reference
title: self-describing-secrets.every-needed-secret-is-listed
description: What a mechanical check of the rule self-describing-secrets.every-needed-secret-is-listed, and why it exists.
---

# self-describing-secrets.every-needed-secret-is-listed

Every secret or setup value that a pipeline or the application's configuration asks for is on the list.

## What it checks

Does every name that the pipelines and the configuration ask for appear on the list?

## Why

A secret that is used but not listed is exactly the one nobody can explain.
