---
type: lookup-reference
title: there-is-always-a-way-in.tried-on-a-schedule
description: What a mechanical check of the rule there-is-always-a-way-in.tried-on-a-schedule looks at, and why it exists.
---

# there-is-always-a-way-in.tried-on-a-schedule

The way in is tried on a schedule.

## What it checks

The page has a list of the times it was tried: the day, who did it, whether it worked, and how long it took. The last one that worked is not older than the page itself says it may be.

## Why

Keys are changed, scripts grow old, and people forget. All of it is found in ten minutes on an ordinary Tuesday.

## A breach, and the known exceptions

No try within the time. A try that failed counts as a try that found something, and not as one that worked: the next one must follow.

## The baseline

The first try is made when the page is written, by somebody who did not write it.

## Proving the check works

Set the last day that worked back by a year, and the check must fail. Mark the only try as failed, and it must fail too.
