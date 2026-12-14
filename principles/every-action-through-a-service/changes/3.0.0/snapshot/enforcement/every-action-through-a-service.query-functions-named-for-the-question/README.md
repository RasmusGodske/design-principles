---
type: lookup-reference
title: 'every-action-through-a-service.query-functions-named-for-the-question: what it checks'
description: 'Query service functions are named after the question they answer, never a generic "find with filters".'
---

# every-action-through-a-service.query-functions-named-for-the-question

## What it checks

Does each query function say what it asks (cars owned by, count active), or is there one function taking arbitrary filters?

## Why

A generic finder lets every caller invent its own question and hides what the module really answers.
