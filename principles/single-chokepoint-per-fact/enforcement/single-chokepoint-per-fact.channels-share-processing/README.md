---
type: lookup-reference
title: 'single-chokepoint-per-fact.channels-share-processing: what it checks'
description: 'Data that arrives through more than one channel is handed to one shared function that does the processing.'
---

# single-chokepoint-per-fact.channels-share-processing

## What it checks

For data arriving by push and by polling (or any two doors), do both hand over to one function, with each channel keeping only unpacking and receipt?

## Why

Two nearly identical copies drift: a fix lands in one and the data slowly stops agreeing.
