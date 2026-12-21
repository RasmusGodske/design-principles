---
type: index
title: Personal Data Has a Purpose — enforcement
description: How each rule of Personal Data Has a Purpose can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Personal Data Has a Purpose — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `personal-data-has-a-purpose.purpose-written`: a check over the register: every entry has a purpose, non-empty.
- `personal-data-has-a-purpose.retention-written`: a check over the register: every entry has a retention period, a length of time or "while X lasts", and says whether the end deletes or anonymises.
- `personal-data-has-a-purpose.register-in-repository`: a check that the register file exists, parses, has unique keys, the required sections, and no entry carries a field outside the agreed ones.
- `personal-data-has-a-purpose.every-column-sorted`: the column test: run every migration on an empty database, list every column, and fail on a column the register does not sort, naming it. The same pass sorts the columns for the sensitive/not question of the protected sensitive data principle.
- `personal-data-has-a-purpose.register-names-only-real-columns`: the other direction of the column test: every column the register names is found in the listed schema; a stale entry fails, naming it.
- `personal-data-has-a-purpose.deletion-plan-covers-register`: a check comparing the keys of the register with the keys of the plan, both ways: an entry without a step fails, and a step without an entry fails.
- `personal-data-has-a-purpose.export-plan-covers-register`: the same two-way comparison, run over the export plan.
- `personal-data-has-a-purpose.backup-lifetime-stated`: a check that every backup entry in the register has a lifetime, and that it matches the configured retention where the configuration can be read.

## Needs review

- `personal-data-has-a-purpose.expiry-is-automatic`: a reviewer takes one entry with a period and finds the job that expires it; a test that sets the clock past the period and sees the data gone shows it works.
- `personal-data-has-a-purpose.sorting-lives-in-register`: a reviewer looks for a sorting marker in a column comment or a migration; the test reads only the register.
- `personal-data-has-a-purpose.other-places-have-entries`: a reviewer lists the file stores, outside services, log destinations and backups in the project and asks of each: where is its entry? Whenever one is added or changed, the register is read again.
- `personal-data-has-a-purpose.free-text-marked-with-use`: a reviewer reads the free-text fields in the column list and checks each says how people use it.
- `personal-data-has-a-purpose.backups-never-edited`: a reviewer reads the restore and deletion procedures for a step that edits a backup.
- `personal-data-has-a-purpose.deleted-ids-reapplied-after-restore`: a reviewer reads the restore procedure for the step that re-applies the list, and checks the list holds ids, not names.

## Not worth enforcing

(none)
