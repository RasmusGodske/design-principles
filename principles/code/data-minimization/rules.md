---
type: lookup-reference
title: Data Minimization — rules
description: Every rule of data minimization as one statement with its stable key, for projects that cover, check or review them one by one.
---

# Data Minimization — rules

## Rules

- `data-minimization.audit-stores-references`: A durable history record stores the identifier of a person, never a copy of their personal fields.
- `data-minimization.snapshot-only-when-result-depends`: A value is snapshotted into a durable record only when the computed result depends on it.
- `data-minimization.erasure-leaves-no-copy`: Deleting a person from the primary store leaves no copy of their personal data in any other durable artifact.
- `data-minimization.excluded-data-stays-excluded`: Data that a filter or scope excludes is retained in no secondary store, such as raw payloads, request logs or telemetry.
- `data-minimization.trim-before-first-write`: Excluded data is rejected or trimmed before the first point of persistence, not afterwards.
- `data-minimization.fixtures-scrubbed`: A fixture recorded from a real system is scrubbed of personal data before it is committed.
- `data-minimization.docs-state-facts-not-customers`: A committed document states behavior as a system fact and names no customer or person.
- `data-minimization.no-committed-secrets`: No credential or token is committed to the repository.
- `data-minimization.scrub-by-allowlist`: A scrubbing or filtering mechanism keeps fields on an allowlist and scrambles or drops every other field.
- `data-minimization.outside-data-picked-by-field`: Data from another system is passed on only as the fields chosen for it, never as the whole answer.
- `data-minimization.failed-call-logs-only-the-error`: A failed call to another system is logged as its error code and error message, never as the whole answer.
- `data-minimization.logged-error-message-scrubbed`: Personal data in another system's error message is removed before the message is logged.

## Retired

None yet.
