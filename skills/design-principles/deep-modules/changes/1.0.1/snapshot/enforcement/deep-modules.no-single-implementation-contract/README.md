---
type: lookup-reference
title: deep-modules.no-single-implementation-contract
description: "does this interface have two implementations today, or is it a family or contract module?"
---

# deep-modules.no-single-implementation-contract

> A published contract has at least two implementations, or is a family’s contract, or belongs to a contract module.

## What it checks

A reviewer asks of each published contract: who implements it? One implementation in a leaf module is shallow ceremony; the service class is the contract.

## Why

An interface with one implementation, extracted for testability, adds a name to learn and hides nothing.
