---
type: lookup-reference
title: watched-dependencies.updates-taken-promptly
description: The question a reviewer asks about the rule watched-dependencies.updates-taken-promptly, and why it exists.
---

# watched-dependencies.updates-taken-promptly

An update proposal is taken in or answered promptly and never left waiting.

## What it checks

Look at the update proposals open now and the ones merged recently: how long did each wait, and is anyone answering them? Small ones may merge themselves when the checks are green; a major one should arrive ready for the maintainer, prepared with what changed, never as a bare request to upgrade.

## Why

A proposal left for months makes the next update a large one, and a security fix a scramble.
