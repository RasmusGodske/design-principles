---
type: lookup-reference
title: pure-core-persistent-shell.no-contrived-core
description: "does this pure wrapper compute anything, or only forward a form to a store?"
---

# pure-core-persistent-shell.no-contrived-core

> No core is extracted from plain create-read-update-delete glue merely to make something testable.

## What it checks

A reviewer asks: is there real computation (pricing, scoring, validation, eligibility) behind this core, or is it a shallow pure-looking wrapper over glue?

## Why

The pattern is for logic that computes; a wrapper made for testability fails the deletion test of the deep modules principle.
