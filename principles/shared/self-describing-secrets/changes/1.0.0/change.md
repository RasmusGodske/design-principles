---
description: A new principle: a secret and the setup values with it explain themselves; one home by the cost of losing it, a name that says what it is, notes, a list in the repository, and a scanner.
---

## What changed

A new principle, Self-Describing Secrets, with eleven rules. A secret that is costly to lose has one home and every other place is a copy; a cheap one may live where it is used with the way to make a new one beside it. A name says what the secret is and its environment, in one written naming order. Notes say where it came from, where it is used and how to rotate it. A list in the repository, with no values, has one keyed entry per secret or setup value, checked both ways against what the pipelines and the configuration ask for. A scanner runs on every change, and no secret appears in the logs. Setup values that are not secret (client ids, application ids) follow the same rules and are marked so. A guide covers homes, naming orders, notes, the list, what to do when a secret leaks, and the limits of a scanner.

## Why

A secret is written once and needed rarely, so its story is forgotten exactly when it expires. Writing the story beside it means anyone can understand, find and replace it without asking.

## How to migrate

1. Add a coverage file for each of the eleven rules (`design-principles coverage init`).
2. Write the list: one entry per secret and setup value, starting from what the pipelines and the configuration ask for.
3. Choose the naming order, write it in the list's header, and rename what does not follow it.
4. For each secret, decide whether it is costly or cheap to lose; give a costly one one home with notes, and write the steps to make a new one beside each cheap one.
5. Add the scanner to the pipeline, and check what the code logs near authentication and configuration.

## How to enforce

Six rules can be checked mechanically (the list, its entries, both directions against the configuration, the naming pattern, the scanner); five need review. The enforcement pages give the idea, none built yet.
