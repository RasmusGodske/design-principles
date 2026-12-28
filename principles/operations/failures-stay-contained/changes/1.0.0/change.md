---
description: A new principle in the operations family, Failures Stay Contained - each system runs in a space of its own with walls that keep it from reaching or starving the others, the walls come with the space, and a test tries them on a schedule.
---

## What changed

A new principle, Failures Stay Contained, the fifth in the operations family. Each system runs in a space of its own. It cannot reach another unless that way is described, its credentials open nothing of another's, and it has a ceiling on what it can take. The platform keeps room for itself. The walls come from one template, a system cannot change its own, and a test on a schedule tries to get through them.

## Why

Systems that share servers share their failures. The least important one is the one nobody looks after, and without walls it decides how the most important one fares: by being broken into, or only by taking all the memory. Walls that nobody has tried may be described and shown everywhere, and still not hold.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Write the list of what the systems share.
3. Make the template of a space, and two small spaces from it. Run the test of the walls between them.
4. Move the systems into spaces one at a time, the least important first. Write down the ways that are used as openings before the walls go up.
5. Set the ceilings well above what each system used last month.

## How to enforce

There are guides for `failures-stay-contained.no-way-unless-described`, `failures-stay-contained.each-has-a-ceiling`, `failures-stay-contained.cannot-change-own-walls` and `failures-stay-contained.walls-are-tried`, all tried on a small cluster and seen failing. `failures-stay-contained.own-space` and `failures-stay-contained.shared-parts-are-listed` need review. The other pages give the ideas only.
