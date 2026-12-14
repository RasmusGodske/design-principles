---
type: lookup-reference
title: explicit-names.no-abbreviations
description: What the check looks at for the rule "Names contain no abbreviations except words every reader already knows, such as id and url."
---

# explicit-names.no-abbreviations

> Names contain no abbreviations except words every reader already knows, such as id and url.

## What it checks

A rule bans a deny list of abbreviations (emp, tx, cfg, amt and the project's own). It is a list of known offenders, so it cannot find new ones; review catches those.

## Why

An abbreviation is a name the reader has to decode.
