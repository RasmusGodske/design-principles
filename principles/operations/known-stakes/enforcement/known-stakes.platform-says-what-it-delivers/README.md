---
type: lookup-reference
title: known-stakes.platform-says-what-it-delivers
description: What a mechanical check of the rule known-stakes.platform-says-what-it-delivers looks at, and why it exists.
---

# known-stakes.platform-says-what-it-delivers

A platform that carries several systems has a stakes file that says what it delivers.

## What it checks

The platform's file has the time to come back when one server dies, the time to come back when everything is lost, how often it is backed up, and the day each was last tried.

## Why

A system can only be held against numbers that exist, and a number nobody has tried is a hope.

## A breach, and the known exceptions

A missing number, a number with no day beside it, or a day too long ago. A platform with one server gives the same time for a dead server and for losing everything, and that passes: it is true.

## The baseline

None. There is one file, and it is written when the check is switched on. Where nothing has been tried yet, the honest way is to try it first, and not to write a day that did not happen.

## Proving the check works

It must fail when the time for losing everything is missing, when its day is not a day, and when the day is a year ago. It must pass for the same file with a day from last month.
