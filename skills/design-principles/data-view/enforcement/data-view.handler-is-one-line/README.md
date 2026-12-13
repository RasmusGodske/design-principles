---
type: lookup-reference
title: 'data-view.handler-is-one-line: what it checks'
description: 'A presentation calls exactly one data view and presents the result, with no condition and no other call.'
---

# data-view.handler-is-one-line

## What it checks

Request handlers, API endpoints and assistant tools have one statement that calls a data view and returns its result; no conditionals, no second service call.

## Why

A handler that assembles or decides is where visibility rules leak out of the on-behalf services and get copied into each new presentation.
