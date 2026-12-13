---
type: lookup-reference
title: data-minimization.excluded-data-stays-excluded
description: The question a reviewer asks for the rule "Data that a filter or scope excludes is retained in no secondary store, such as raw payloads, request logs or telemetry."
---

# data-minimization.excluded-data-stays-excluded

> Data that a filter or scope excludes is retained in no secondary store, such as raw payloads, request logs or telemetry.

## What it checks

List the secondary stores (raw payloads, webhook logs, debug tables, telemetry). Does any of them keep data the system's own filters declared out of scope?

## Why

A log that keeps the unfiltered original has quietly overruled the filter.
