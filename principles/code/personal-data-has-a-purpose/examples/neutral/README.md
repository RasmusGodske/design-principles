---
type: binding-rule
title: A personal data register, neutral example
description: A small invented register for a library lending app, with its deletion plan steps.
---

# A personal data register, neutral example

An invented lending library. Entries describe places, never people.

```
## Database columns

personal:
  members.name:
    why: to address the member and print the loan slip
    kept: while the membership lasts, then deleted
    deletion step: D1       export step: E1
  members.email:
    why: to send reminders
    kept: while the membership lasts, then deleted
    deletion step: D1       export step: E1
  sign_ins.ip_address:
    why: to investigate a sign-in the member did not make
    kept: 90 days, then cleared by the nightly cleanup job
    deletion step: D2       export step: E2

may contain personal data:
  loans.staff_note:
    how used: free text from the desk, may name the member's family
    kept: while the loan record is kept
    deletion step: D1       export step: E1

not personal:
  books.title, books.shelf_code, loans.due_date, ...

## Files
  member photos: kept while the membership lasts; deletion step D3; export step E3

## Outside services
  reminder emails (mail sender): the address and name; deleted on request, step D4; export step E4

## Logs and error reports
  error tracker: no personal data by design; the actor is an id; step D5 says so

## Backups
  nightly snapshot: kept 30 days; a deletion is complete when the last snapshot with the member expires
    deletion step: D6 (wait for expiry, re-apply the deleted-ids list on restore)    export step: E5 (not exported: only copies of what the other entries export)
```

The deletion plan then has steps D1 to D6, and the check compares them with the register's entries in both directions. A list of ids deleted on request sits next to the plan, and the restore procedure ends with "re-apply that list".
