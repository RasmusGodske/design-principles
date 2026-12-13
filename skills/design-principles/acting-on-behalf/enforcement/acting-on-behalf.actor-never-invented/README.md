---
type: lookup-reference
title: 'acting-on-behalf.actor-never-invented: what it checks'
description: 'A job or task that nobody triggered has no actor and does not borrow an invented system user.'
---

# acting-on-behalf.actor-never-invented

## What it checks

Where a job or task has no trigger, does the code say it has no actor, or does it construct or look up a made-up "system" user to pass along?

## Why

An invented actor carries permissions nobody granted and makes the audit trail say someone did something they did not do.
