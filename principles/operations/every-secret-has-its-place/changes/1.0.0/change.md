---
description: A new principle in the operations family, Every Secret Has Its Place - a secret nobody needs to know is made inside the running system, one that may be needed back lies where a person can open it, and each system can open only its own.
---

## What changed

A new principle, Every Secret Has Its Place, the seventh in the operations family. It splits secrets by one question: if it vanished today, could the system just make a new one? If yes, it is made inside and stays there. If no, it is kept in a store outside, where a person can open it. No secret lies readable in a repository, a scrambled one may. Each system's key to the store opens only its own secrets, and that key is the only one handed over by hand.

## Why

The shared principle Self-Describing Secrets says what a secret is called and what is written about it. It leaves open where the secrets of a running system are kept and who can open them. The costly mistakes are made there: a key made inside that nobody can bring back, and one key to the store for everything.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Go through the list of secrets and ask the one question of each. Whatever cannot be made again and is not in a store goes there today.
3. Give each system its own area in the store and its own key.
4. Let the rest follow when a secret is replaced anyway.

## How to enforce

There are guides for `every-secret-has-its-place.never-readable-in-a-repository`, `every-secret-has-its-place.made-inside-when-nobody-needs-it`, `every-secret-has-its-place.each-system-opens-only-its-own`, `every-secret-has-its-place.only-the-first-key-by-hand` and `every-secret-has-its-place.works-while-the-store-is-away`, all tried: the first on small files, the others on a small cluster. `every-secret-has-its-place.can-be-opened-when-needed-back` needs review. The other pages give the ideas only.
