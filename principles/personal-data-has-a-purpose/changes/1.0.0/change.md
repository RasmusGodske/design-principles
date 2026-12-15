---
description: A new principle: every kind of personal data has a written purpose and retention, a register in the repository checked against the database columns, and written deletion and export plans covering every place; backups are short-lived.
---

## What changed

A new principle, Personal Data Has a Purpose, with fourteen rules. Every kind of personal data has a written purpose and a written retention period, and expiry is automatic and tested. A register in the repository has one keyed entry per place personal data lives; a test sorts every database column as personal, may contain personal data, or not personal, and fails on a column it cannot place or an entry with no column. Files, outside services, logs and error reports, and backups are written down and reviewed. Free-text fields are marked with how they are used. A written deletion plan and a written export plan each have a step for every register entry, checked both ways. Backups are never edited: they are short-lived, their lifetime is in the register, and a list of ids deleted on request is re-applied after a restore. A guide covers the register, the column test, the plans and backups. The principle is a way of designing, not legal advice.

## Why

Personal data is easy to collect by accident and hard to find afterwards. If nothing in the repository mentions it, an agent or a developer building a feature will not raise it. Writing the decision down where it is met, and checking it against the schema, keeps it from going stale.

## How to migrate

1. Add a coverage file for each of the fourteen rules (`design-principles coverage init`).
2. Create the register with its sections; run the column test once and write the existing failures into a baseline.
3. Write purpose, retention and expiry for the kinds of data with the most people in them first.
4. Write the deletion plan and the export plan, one step per register entry, and add the check that compares them with the register.
5. State each backup's lifetime in the register, and start the list of ids deleted on request.

## How to enforce

Eight rules can be checked mechanically (the purpose and retention fields, the register, the column test both ways, the two plans and the backup lifetimes); six need review. Each principle's enforcement index lists them by key. The enforcement pages give the idea, none built yet.
