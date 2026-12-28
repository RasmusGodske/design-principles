---
type: lookup-reference
title: known-stakes.platform-meets-the-most-demanding
description: What a mechanical check of the rule known-stakes.platform-meets-the-most-demanding looks at, and why it exists.
---

# known-stakes.platform-meets-the-most-demanding

No system asks for more than the platform under it delivers.

## What it checks

For every system on the platform, its two answers are compared with what the platform delivers, both when one server dies and when everything is lost. Where the system gives a longer time for losing everything, that time is used for that case. A failure names both sides and both numbers.

## Why

Otherwise a system is promised to its users on a platform that cannot keep the promise, and the difference is found during a failure.

## A breach, and the known exceptions

A system that may be down for 4 hours, on a platform that takes a day to be built again. The system that gives a longer time for losing everything is held against that one for that case. A system that may lose everything fits any platform.

## The baseline

None. A system that does not fit is a decision for its owner that day: it moves, the platform is made stronger, or the answer is changed. A list of systems that do not fit would be a list of broken promises.

## Proving the check works

With a booking system that may be down for 4 hours: it must pass on a platform that comes back in 2 minutes and is rebuilt in 3 hours, and fail when both become a day. The message must name the system, what it asks for and what the platform delivers.
