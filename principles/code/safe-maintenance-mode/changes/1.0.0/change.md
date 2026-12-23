---
description: A new principle, Safe Maintenance Mode - one switch that stops everything in an application that can write, a check that says when it is quiet, and the database as the lock.
---

## What changed

A new principle, Safe Maintenance Mode. One switch stops requests that change data, background jobs and scheduled tasks, without a restart. It drains, or it stops at once. Whatever arrives from outside is told to try again later. A check says when everything is quiet or names what is still busy, and then the database refuses writes from the application, so a forgotten part shows up as an error. A page shows what Laravel already does and what is left to build.

## Why

A maintenance mode is usually a closed page. Restoring, moving or repairing data needs more: nothing may write, and somebody must be able to see that nothing does.

## How to migrate

1. Add a coverage file for each rule (`design-principles coverage init`).
2. List every way the application writes: requests, jobs, scheduled tasks, messages from outside. See which of them your present maintenance mode stops, on every machine.
3. Write the test that turns the switch on and tries each of them.
4. Add the check that says quiet or names what is busy.
5. Add the lock in the database, and try all of it once outside production before it is needed.

## How to enforce

All eight rules can be tested, most of them by one test that turns the switch on and tries every way to write. The enforcement pages give the ideas; none is built yet.
