---
type: lookup-reference
title: nothing-fails-silently.errors-findable-from-repository
description: What a mechanical check of the rule nothing-fails-silently.errors-findable-from-repository, and why it exists.
---

# nothing-fails-silently.errors-findable-from-repository

An agent reading the repository can find which tracker and project its errors go to, how to get access, where the outside check lives and who gets the alerts, written in the repository or by a reference to where the environment's documentation lives.

## What it checks

Does the repository either hold a page with each of the four things filled in, or point to where the environment's documentation lives, from the place the project's index points to?

## Why

Without it, finding where errors go is a search through chat history.
