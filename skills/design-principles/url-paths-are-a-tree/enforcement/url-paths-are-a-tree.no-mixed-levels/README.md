---
type: lookup-reference
title: 'url-paths-are-a-tree.no-mixed-levels: what it checks'
description: 'No level of a path mixes fixed words and parameters, except the word `create` beside an id.'
---

# url-paths-are-a-tree.no-mixed-levels

## What it checks

Among all routes sharing a prefix, the next segment is either always fixed words or always a parameter, with `create` the only fixed word allowed beside an id; ids are never free text.

## Why

A fixed word beside an id makes the router guess whether the word is an id.
