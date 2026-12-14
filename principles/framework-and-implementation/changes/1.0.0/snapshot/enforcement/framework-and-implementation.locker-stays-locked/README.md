---
type: lookup-reference
title: framework-and-implementation.locker-stays-locked
description: "does any framework or UI code open a locker, even for just one key?"
---

# framework-and-implementation.locker-stays-locked

> The framework never reads, branches on or validates the contents of an implementation’s locker.

## What it checks

A reviewer asks: does framework code, a generic settings screen or a report read into a locker? The implementation supplies its own form and validation through a contract, and the framework renders what it is given. Generic mechanics such as encryption at rest are fine.

## Why

A locker that is read has become a contract in disguise, with nothing documenting it.
