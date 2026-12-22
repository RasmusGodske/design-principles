---
type: lookup-reference
title: Data Minimization — enforcement
description: Every rule of data minimization sorted by how it can be enforced: easy to check mechanically, needs review, or not worth enforcing.
---

# Data Minimization — enforcement

These are suggestions, never implementations: the shape of a check, in a few lines, for a project to adapt. Nothing here is run for you.

## Easy to check mechanically

- `data-minimization.audit-stores-references`: a schema check for personal columns (name, email, phone) in audit and history tables.
- `data-minimization.fixtures-scrubbed`: a scan of committed fixtures for emails, phone numbers and tokens.
- `data-minimization.no-committed-secrets`: a secret scanner run on every push, on the history too.
- `data-minimization.scrub-by-allowlist`: a test that feeds the scrubber a field nobody has seen and expects it to be scrambled.

## Needs review

- `data-minimization.snapshot-only-when-result-depends`: for each copied field, would the result be identical without it?
- `data-minimization.erasure-leaves-no-copy`: walk audit rows, snapshots, logs, fixtures and docs for survivors of an erased person.
- `data-minimization.excluded-data-stays-excluded`: walk every secondary store and compare it with what the primary filter admits.
- `data-minimization.trim-before-first-write`: filtering happens before any write, including debug and queue writes.
- `data-minimization.outside-data-picked-by-field`: for each answer from another system, find the written list of fields that go on; a test adds an unknown field to a fake answer and expects it to stop there.
- `data-minimization.failed-call-logs-only-the-error`: read what is logged when a call fails; the whole body is the red flag.
- `data-minimization.logged-error-message-scrubbed`: ask whether the other system's message can repeat a name or a number that was sent.
- `data-minimization.docs-state-facts-not-customers`: read each doc as an outsider; a named customer or person is the red flag.

## Not worth enforcing

None.
