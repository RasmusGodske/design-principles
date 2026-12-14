---
type: lookup-reference
title: watched-dependencies.pinned-exactly
description: What a mechanical check of the rule watched-dependencies.pinned-exactly, and why it exists.
---

# watched-dependencies.pinned-exactly

Every dependency is pinned to one exact version: a library by a lock file, an image or a pipeline step by a digest or a commit, never by a name that can move.

## What it checks

Look at every place a dependency is named: the lock file for each library manager, each image reference, each pipeline step. Does each carry one exact version or a digest or commit, and is anything a tag, a branch, a range or `latest`?

## Why

A name that can move can point at different code tomorrow. What was tested is then not what runs, and a hijacked tag reaches you without a change in your repository.
