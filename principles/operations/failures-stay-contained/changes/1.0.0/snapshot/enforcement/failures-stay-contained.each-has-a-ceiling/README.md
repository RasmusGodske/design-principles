---
type: lookup-reference
title: failures-stay-contained.each-has-a-ceiling
description: What a mechanical check of the rule failures-stay-contained.each-has-a-ceiling looks at, and why it exists.
---

# failures-stay-contained.each-has-a-ceiling

Each system has a ceiling on each thing it can use up.

## What it checks

Every space has a ceiling for memory, processor time, disk and the number of programs, and every program in it has one of its own. A program that takes all it can is stopped, and the neighbour does not notice.

## Why

Most of what takes a neighbour down is no attack. It is a loop, a file that grows, or a queue that nobody empties.

## A breach, and the known exceptions

A space without a ceiling, or with one for memory and none for disk. A high ceiling is no breach, as long as all of them together leave room.

## The baseline

Systems that run already: set the ceiling at twice what each used at its highest in the last month, and lower it later.

## Proving the check works

Start a program that takes memory until it is stopped, and one that fills the disk. Both must be stopped at the ceiling, and the service in the space beside it must not have restarted. Ask for more than the ceiling: it must be refused before it starts.
