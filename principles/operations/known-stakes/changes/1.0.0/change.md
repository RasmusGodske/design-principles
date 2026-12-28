---
description: A new principle in the operations family, Known Stakes - every system says in writing how long it may be down and how much recent data it may lose, and a check holds that against what the platform under it delivers.
---

## What changed

A new principle, Known Stakes, the third in the operations family and the one the others take their size from. Every system answers two questions in a stakes file: how long it may be down, and how much recent data it may lose. Any answer is allowed when it is written down. A shared platform has a file of its own that says what it delivers, and a check compares the two whenever either changes. A person owns the answers.

## Why

The family already said that how much of a principle applies follows the application's stakes, and nothing said what the stakes are, where they are written or who decides them. Without that, a small tool gets three copies because its builder liked the idea, and the system everybody depends on gets one.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Write a stakes file for each system, with the person who relies on it most. It takes a few minutes each.
3. If several systems share a platform, write the platform's file, with numbers that were tried. Where nothing was tried, say so and try it.
4. Compare them by hand once. What does not fit is a decision for its owner.
5. Write the check that compares them, and run it on changes to either side.

A repository that covers Any Moment Can Be Restored can now point at its stakes file as the reason a rule applies or does not.

## How to enforce

`known-stakes.two-answers-in-writing` and `known-stakes.platform-meets-the-most-demanding` are the two to start with, and one script can hold both. `known-stakes.kept-where-it-is-run` needs review. There is a guide with a sketch of one script for `known-stakes.two-answers-in-writing`, `known-stakes.platform-says-what-it-delivers` and `known-stakes.platform-meets-the-most-demanding`; the script was built and seen failing on the example's files. The other pages give the ideas only.
