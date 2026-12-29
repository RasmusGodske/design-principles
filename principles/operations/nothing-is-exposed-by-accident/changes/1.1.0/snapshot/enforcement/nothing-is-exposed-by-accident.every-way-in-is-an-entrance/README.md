---
type: lookup-reference
title: nothing-is-exposed-by-accident.every-way-in-is-an-entrance
description: How the rule nothing-is-exposed-by-accident.every-way-in-is-an-entrance can be checked, and why it is worth it.
---

# nothing-is-exposed-by-accident.every-way-in-is-an-entrance

Every way into a system is written down as an entrance.

## What it checks

Everything on the platform that gives something an address outside its own space: routes, load balancers, open ports on machines, names in the DNS, and storage that can be read by a link. Each must come from an entrance on the list.

## Why

The list is what people look at when they ask what can be reached. If there is a second way to get an address, the list is wrong, and it is wrong exactly where nobody looks.
