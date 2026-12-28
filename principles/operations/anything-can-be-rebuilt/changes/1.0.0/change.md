---
description: A new principle in the operations family, Anything Can Be Rebuilt - the platform and every system on it can be built again on empty servers from the repository, the store of secrets and the copies of the data, and that is rehearsed and timed.
---

## What changed

A new principle, Anything Can Be Rebuilt, in the operations family. What runs can be built again from three places and no fourth. Nothing that a rebuild needs lives on what is rebuilt. The steps are carried out by a program and end with a written check. The whole is rehearsed on a schedule, in an empty place that cannot reach what is in use, and the time it took is the time the platform promises.

## Why

Any Moment Can Be Restored brings back the data of one system. It says nothing about the servers, the network and everything else around it. Many platforms are described in full and have never been built from that description, and the time they promise is a guess.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Ask the question of the circle: if everything were down, could the repository, the store and the copies be opened?
3. Write the list of what is needed from the outside.
4. Run the small rehearsal, inside one machine. Describe what it finds missing.
5. Plan the first large one, and write its time into the stakes.

## How to enforce

There are guides for `anything-can-be-rebuilt.rehearsed-on-a-schedule`, `anything-can-be-rebuilt.nothing-else-is-needed` and `anything-can-be-rebuilt.finished-when-the-check-passes`, tried on a small scale and seen failing. `anything-can-be-rebuilt.nothing-needed-lives-there` and `anything-can-be-rebuilt.outside-needs-are-listed` need review. The other pages give the ideas only.
