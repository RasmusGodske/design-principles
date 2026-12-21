---
type: lookup-reference
title: self-describing-secrets.scanner-runs-on-every-change
description: What a mechanical check of the rule self-describing-secrets.scanner-runs-on-every-change, and why it exists.
---

# self-describing-secrets.scanner-runs-on-every-change

A scanner runs on every change and fails on anything that looks like a secret.

## What it checks

Does the pipeline run a secret scanner on every change, and does it fail the build when it finds something?

## Why

A secret in code reaches history, copies and caches; catching it before the merge is the only moment it is cheap.
