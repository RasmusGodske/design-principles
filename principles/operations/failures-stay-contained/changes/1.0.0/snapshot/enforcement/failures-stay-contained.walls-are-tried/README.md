---
type: lookup-reference
title: failures-stay-contained.walls-are-tried
description: What a mechanical check of the rule failures-stay-contained.walls-are-tried looks at, and why it exists.
---

# failures-stay-contained.walls-are-tried

A test on a schedule tries to get through the walls.

## What it checks

Two small spaces exist only for this, made from the same template as all others. From inside the first, each way into the second is tried: a call, a secret, the walls themselves, the ceiling. Before that, the test makes sure that what should work does work.

## Why

A wall can be described, applied and shown everywhere, and still not hold: the network does not know it, or a rule beside it lets everything through. Nobody notices, since all that should work does work.

## A breach, and the known exceptions

Any attempt that is allowed. Also an attempt that fails for another reason than being refused, since then nothing was tried.

## The baseline

None. If it fails the first time, that is the finding.

## Proving the check works

Take the walls of both trial spaces down, and the test must fail at the call. Then stop the service it calls, with the walls up: it must fail too, and not report that the call was refused.
