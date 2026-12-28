---
description: A new principle in the operations family, There Is Always a Way In - a way in for the worst day that is written down, does not need what it repairs, is prepared beforehand, is opened by a person each time, ends by itself and is tried.
---

## What changed

A new principle, There Is Always a Way In, the eighth in the operations family. Every system has a way in for the day when nothing else works. It is written down, does not need the thing it repairs, and is prepared on a calm day. A person decides each time who gets in, also when that is an agent. What is handed out ends by itself, and the way in is shut again, leaves a trace and is tried on a schedule. The principle does not choose how. It lists the questions that whoever sets a system up must ask the owner.

## Why

Without a decision, the way in is either missing on the day or left open afterwards. Both follow from nobody having asked. An agent that sets up a platform would choose whatever is easiest to build, and the owner would learn of it on the worst day.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Ask the owner the questions, one at a time, and write the answers on one page.
3. Let somebody who did not write the page try it.
4. Take back the keys without an end that people and agents hold "for emergencies".

## How to enforce

The page is the enforcement, and one small check keeps it alive: `there-is-always-a-way-in.written-where-it-is-found` and `there-is-always-a-way-in.tried-on-a-schedule` have a guide with the script. `there-is-always-a-way-in.ends-by-itself` has a guide for Kubernetes, tried on a small cluster. Most of the others need review, best by whoever tries the way in. There is a worked example for a Kubernetes platform.
