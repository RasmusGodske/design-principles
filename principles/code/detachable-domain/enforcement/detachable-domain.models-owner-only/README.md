---
type: lookup-reference
title: detachable-domain.models-owner-only
description: "a model imported or called outside the service layer of the domain that owns it fails"
---

# detachable-domain.models-owner-only

> Only the owning domain’s service touches that domain’s models.

## What it checks

No class outside the owning domain, and no handler inside it, creates, saves, deletes or queries a model of that domain; other domains and handlers speak to its service.

## Why

Single-owner control: every change to an entity flows through one service, so invariants, validation, events and audit live in one place, and the dependency graph can be reviewed by reading the services it crosses.
