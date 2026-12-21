---
type: lookup-reference
title: Self-Describing Secrets — rules
description: Every rule of Self-Describing Secrets, each as one statement with its stable key.
---

# Self-Describing Secrets — rules

## Rules

- `self-describing-secrets.costly-secret-has-one-home`: A secret that is costly to lose has one home holding its value and notes, and every other place holding it is a copy that can be rebuilt from the home.
- `self-describing-secrets.cheap-secret-documents-recreation`: A secret kept only where it is used is cheap to recreate, with how to make a new one written next to that place.
  Applies when: a secret has no home of its own and lives only where it is used.
- `self-describing-secrets.name-says-what-it-is`: The name of a secret or setup value says what it is, including its environment.
- `self-describing-secrets.one-naming-order`: The project writes down one naming order for secrets and setup values, and every name follows it.
- `self-describing-secrets.notes-say-origin-use-rotation`: The notes of a secret say where its value came from and how it was created, where it is used, and how to rotate it.
- `self-describing-secrets.list-in-repository`: The repository holds a list of every secret and setup value the project needs, with no values, one keyed entry each.
- `self-describing-secrets.entry-says-what-it-is`: A list entry says what the item is for, where it lives, what uses it, whether it is secret, and how to create or rotate it or where the notes say so.
- `self-describing-secrets.every-needed-secret-is-listed`: Every secret or setup value that a pipeline or the application's configuration asks for is on the list.
- `self-describing-secrets.no-unused-list-entry`: Nothing on the list is unused.
- `self-describing-secrets.scanner-runs-on-every-change`: A scanner runs on every change and fails on anything that looks like a secret.
- `self-describing-secrets.no-secret-in-logs`: No secret value appears in the logs.

## Retired

None yet.
