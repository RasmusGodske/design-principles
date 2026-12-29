---
type: lookup-reference
title: nothing-is-exposed-by-accident.unwritten-is-shut
description: How the rule nothing-is-exposed-by-accident.unwritten-is-shut can be checked, and why it is worth it.
---

# nothing-is-exposed-by-accident.unwritten-is-shut

What is not written down as an entrance cannot be reached.

## What it checks

A machine outside the platform tries the addresses of the machines and of the doors, on all ports, and asks the doors for names that exist inside but have no entrance. Nothing may answer that is not on the list. The same is tried from the private network.

## Why

It is the rule the others rest on. One sees whether it holds only by standing outside: from the inside everything looks as it was meant.
