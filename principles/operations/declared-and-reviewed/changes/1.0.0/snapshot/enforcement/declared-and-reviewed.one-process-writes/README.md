---
type: lookup-reference
title: declared-and-reviewed.one-process-writes
description: What a mechanical check of the rule declared-and-reviewed.one-process-writes looks at, and why it exists.
---

# declared-and-reviewed.one-process-writes

Only one automatic process can write to the running system.

## What it checks

The list of who may change something on the running system holds the one process, and the parts of the system that manage what runs for it. No person is on it, and no build.

## Why

With two writers, each undoes the other, and nobody can tell why the system looks the way it does.
