---
type: lookup-reference
title: deterministic-tests.no-real-network
description: What a mechanical check of the rule deterministic-tests.no-real-network, and why it exists.
---

# deterministic-tests.no-real-network

An outgoing request that no fake answers fails the test and names the URL.

## What it checks

The base test case makes an unfaked outgoing request throw, with the URL in the message.

## Why

A real call is slow, fails when the other service is down, and asserts on somebody else's data.

## Per stack

- [Laravel](./laravel.md)
