---
description: A new principle in the operations family, Nothing Is Exposed by Accident - every way into a system is written down as an entrance that says from where and who is checked, what is not written down is shut, public is a choice a person approved, and every request inside has a name.
---

## What changed

A new principle, Nothing Is Exposed by Accident, the tenth in the operations family. Every way into a system is written down as an entrance: an address, from where it can be reached, and who is checked there. What is not written down cannot be reached. Being public is a choice with a name under it. The check stands in front of the system, every request that is let in has the name of a person or a system, and all checks ask one source. The safe choice is the easiest one.

## Why

Systems are rarely opened to strangers because somebody decided it. They are open because something was forgotten, or because the safe way took longer. The code family has this thought for the paths of one application. Nothing said it for whole systems, of which many are written by others and cannot be trusted to guard themselves.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Stand outside and write down everything that answers. This is the first list, and it usually holds a surprise.
3. For each, ask the owner from where it should be reached and who should be checked.
4. Make a few levels, and move one system at a time onto one of them.
5. Shut the rest, and let what is not on the list be refused from then on.

## How to enforce

`nothing-is-exposed-by-accident.every-way-in-is-an-entrance`, `nothing-is-exposed-by-accident.unwritten-is-shut`, `nothing-is-exposed-by-accident.says-from-where`, `nothing-is-exposed-by-accident.says-who-is-checked` and `nothing-is-exposed-by-accident.public-is-approved` can be checked mechanically. The others need review. There is a worked design for a Kubernetes platform. No guide is written from a proven check yet; each page says so and holds the idea.
