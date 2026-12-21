---
type: lookup-reference
title: same-thing-same-way.new-says-why
description: How a review of the rule same-thing-same-way.new-says-why is triggered and what it asks, and why it exists.
---

# same-thing-same-way.new-says-why

A new shared component or layout names the closest existing one, and why it was not enough.

## What it checks

Run it only when the catalogue grows: when a change adds a shared component or layout (a new component folder, a new component page). First a script checks that the new entry's page names its closest existing one and why it was not enough. Then a reviewer gets the new entry and the catalogue, and asks: does the reason hold, or should the existing one have been used or extended? A change that adds nothing to the catalogue is not reviewed for this at all.

## Why

Judging whether something duplicates the catalogue is expensive, and almost every change does not need it. Tying the review to the catalogue growing spends it only where it can find something.
