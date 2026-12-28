---
type: lookup-reference
title: declared-and-reviewed.review-shows-the-effect
description: What a mechanical check of the rule declared-and-reviewed.review-shows-the-effect looks at, and why it exists.
---

# declared-and-reviewed.review-shows-the-effect

The review shows what a change does to the running system.

## What it checks

The full description of the system is worked out twice, from the main branch and from the pull request, and the difference is shown on the pull request.

## Why

A reviewer reads what was typed. What counts is what it leads to, and in shared files those are far apart.

## A breach, and the known exceptions

A pull request to the description of a system with no such difference on it, or with a difference that failed and was let through. A change that touches only documentation has an empty difference, and that passes.

## The baseline

None: it starts with the next pull request.

## Proving the check works

Change one number in a file that two systems share. Both must show in the difference. Then break the description, with a file that is named and does not exist: the check must fail, and not show an empty difference.
