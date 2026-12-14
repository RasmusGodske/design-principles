---
type: lookup-reference
title: pure-core-persistent-shell.persistence-is-callers-policy
description: "does the core know whether its result is kept?"
---

# pure-core-persistent-shell.persistence-is-callers-policy

> Whether a core’s result is stored is decided by the caller’s policy, never by the core.

## What it checks

A reviewer asks: does a sandbox, a draft preview or a shadow run persist nothing (or diffs only) by choice of the shell, with the core unchanged? Is the result type designed for the richest consumer, not for what production keeps?

## Why

A sandbox is then not a feature to build: it is the core called with persistence set to no.
