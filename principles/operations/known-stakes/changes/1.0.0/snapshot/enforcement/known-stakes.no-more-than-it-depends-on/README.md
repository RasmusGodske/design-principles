---
type: lookup-reference
title: known-stakes.no-more-than-it-depends-on
description: What a mechanical check of the rule known-stakes.no-more-than-it-depends-on looks at, and why it exists.
---

# known-stakes.no-more-than-it-depends-on

A system promises no more than the outside services it cannot work without.

## What it checks

Each outside service in the file that the system cannot work without has what it promises beside it, and none of them promises less than the system does.

## Why

A sign-in service that may be away for a day makes everything behind it a thing that may be away for a day.
