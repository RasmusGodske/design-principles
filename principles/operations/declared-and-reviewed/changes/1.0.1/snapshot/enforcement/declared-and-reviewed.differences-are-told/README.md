---
type: lookup-reference
title: declared-and-reviewed.differences-are-told
description: What a mechanical check of the rule declared-and-reviewed.differences-are-told looks at, and why it exists.
---

# declared-and-reviewed.differences-are-told

Somebody is told of every difference between what is described and what runs.

## What it checks

Three things lead to a message that somebody receives: a described thing was put back, the process could not apply the description, and the look on a schedule found something nobody described. A fourth is easily forgotten: the process has been switched off for a system for more than a day.

## Why

A change that is put back in silence is made again next week, by the same person, who thinks it did not work. And what nobody hears of when it stops, everybody trusts for as long as it is stopped.

## A breach, and the known exceptions

One of the four happens and no message arrives. A message for a merged change that was applied is no breach, but it is not an alarm either, and belongs in a quieter place.

## The baseline

None: it starts with the first message.

## Proving the check works

Change a described thing by hand, and see the message. Then change it so that the process cannot apply the description, and see that message too, marked as an error. Turn the receiver off, and something must notice that the messages stopped.
