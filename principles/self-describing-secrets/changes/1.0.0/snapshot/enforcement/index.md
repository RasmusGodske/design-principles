---
type: index
title: Self-Describing Secrets — enforcement
description: How each rule of Self-Describing Secrets can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Self-Describing Secrets — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `self-describing-secrets.list-in-repository`: a check that the list file exists, parses, has unique keys, and that no entry carries a field outside the agreed ones (so a pasted value has nowhere to go).
- `self-describing-secrets.entry-says-what-it-is`: a schema check over the list: every field present and not empty, the secret field one of yes or no.
- `self-describing-secrets.every-needed-secret-is-listed`: a check that reads the names the pipeline definitions and the configuration files ask for, and fails on a name missing from the list.
- `self-describing-secrets.no-unused-list-entry`: the same check as the previous one, the other way: fail on a listed name that nothing asks for.
- `self-describing-secrets.one-naming-order`: a pattern check of every name on the list against the pattern the list's header states.
- `self-describing-secrets.scanner-runs-on-every-change`: look at the pipeline definition: the scanner step exists, runs on every change, and a finding fails the build.

## Needs review

- `self-describing-secrets.costly-secret-has-one-home`: a reviewer reads the list and asks, for each costly secret, where the home is and whether a copy exists that the home could not recreate.
- `self-describing-secrets.cheap-secret-documents-recreation`: a reviewer reads each place where a secret lives alone and looks for the steps next to it.
- `self-describing-secrets.name-says-what-it-is`: a reviewer reads the names on the list without opening anything else, and asks whether each can be understood.
- `self-describing-secrets.notes-say-origin-use-rotation`: a reviewer takes one secret, reads only its notes, and tries to say how to replace it.
- `self-describing-secrets.no-secret-in-logs`: a reviewer reads what the code logs near authentication and configuration; a test may set a recognisable fake value and fail if it shows up in the output.

## Not worth enforcing

(none)
