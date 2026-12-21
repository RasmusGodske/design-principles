---
type: lookup-reference
title: self-describing-secrets.costly-secret-has-one-home
description: The question a reviewer asks about the rule self-describing-secrets.costly-secret-has-one-home, and why it exists.
---

# self-describing-secrets.costly-secret-has-one-home

A secret that is costly to lose has one home holding its value and notes, and every other place holding it is a copy that can be rebuilt from the home.

## What it checks

For each secret that took special setup or permissions to make, where does its value live, and could every other copy be rebuilt from there?

## Why

A secret held only in a pipeline's settings, or in one person's notes, is lost with them; a copy that nobody can rebuild is a second home, and the two drift apart.
