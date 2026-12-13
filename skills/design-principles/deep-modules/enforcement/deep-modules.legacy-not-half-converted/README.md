---
type: lookup-reference
title: deep-modules.legacy-not-half-converted
description: "is this module wholly on the explicit public surface, or wholly legacy, or a deliberate extraction?"
---

# deep-modules.legacy-not-half-converted

> A module publishes either explicitly or by kind, never both, and an old area gets no public folder for one new file.

## What it checks

A reviewer asks: is a public folder introduced for one new file in an otherwise old area? Either match the old area’s local convention, or extract a real module. A module that publishes both ways fails.

## Why

A half-converted module hides which classes are contract, which is the one thing the public surface is for.
