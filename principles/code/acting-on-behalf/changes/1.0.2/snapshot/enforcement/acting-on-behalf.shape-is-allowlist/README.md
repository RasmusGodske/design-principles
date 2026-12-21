---
type: lookup-reference
title: 'acting-on-behalf.shape-is-allowlist: what it checks'
description: 'An on-behalf service returns a typed data shape that lists what may ever be shown, never the stored record itself.'
---

# acting-on-behalf.shape-is-allowlist

## What it checks

Public methods of on-behalf services declare a return type from the data-shape folder (or a primitive), and never a stored-record class.

## Why

A shape is an allowlist: a new column on the record reaches no one until someone adds it to the shape on purpose.
