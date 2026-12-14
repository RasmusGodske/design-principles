---
type: lookup-reference
title: 'acting-on-behalf.actor-never-invented: what it checks'
description: 'A job that nobody triggered has no actor and never borrows an invented system user; a verified external caller is a real, stored actor.'
---

# acting-on-behalf.actor-never-invented

## What it checks

Where a job or task has no trigger, does the code say it has no actor, or does it construct or look up a made-up "system" user to pass along? Where a caller is verified (by a signature or a token), is its actor a stored row found by its owner or by an authored key, never created on first use?

## Why

An invented actor carries permissions nobody granted and makes the audit trail say someone did something they did not do.
