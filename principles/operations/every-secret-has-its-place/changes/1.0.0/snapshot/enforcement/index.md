---
type: index
title: Every Secret Has Its Place — enforcement
description: How each rule of Every Secret Has Its Place can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing, with the one question a machine cannot answer.
---

# Every Secret Has Its Place — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it.

A machine can see where a secret lies and who can open it. It cannot see which of the two kinds a secret is. That is the one question for the reviewer, and it is asked once, when the secret is added.

## Easy to check mechanically

- `every-secret-has-its-place.never-readable-in-a-repository`: everything the repository leads to is rendered, and no secret in it has a readable value.
- `every-secret-has-its-place.made-inside-when-nobody-needs-it`: a secret made inside is declared as such, with a length and no value.
- `every-secret-has-its-place.each-system-opens-only-its-own`: with the key of one system, a secret of another is asked for, and must be refused.
- `every-secret-has-its-place.only-the-first-key-by-hand`: a secret made by hand is refused, except the one that is named.
- `every-secret-has-its-place.works-while-the-store-is-away`: the store is cut off, and what runs still has its secrets.
- `every-secret-has-its-place.replaced-without-standing-still`: a secret is replaced on a schedule, while something uses it.
- `every-secret-has-its-place.keys-end-by-themselves`: every key that lets somebody in has a last day.

## Needs review

- `every-secret-has-its-place.can-be-opened-when-needed-back`: for each new secret: if it vanished today, could the system just make a new one?

## Not worth enforcing

(none)
