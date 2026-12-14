---
type: lookup-reference
title: 'acting-on-behalf.actor-never-invented: what it checks'
description: 'An actor is never an invented system user: a job that nobody triggered has none, and a verified external caller is a real actor of its own.'
---

# acting-on-behalf.actor-never-invented

## What it checks

Where a job or task has no trigger, does the code say it has no actor, or does it construct or look up a made-up "system" user to pass along? Where a caller is verified (by a signature or a token), does it get its own actor?

## Why

An invented actor carries permissions nobody granted and makes the audit trail say someone did something they did not do.
