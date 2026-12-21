---
type: concept-explainer
title: Personal Data Has a Purpose
description: Why every kind of personal data needs a written purpose and retention period, a register in the repository checked against the database, and written deletion and export plans that cover every place the data lives. Open when adding a column, a log, an upload, an outside service or a backup that may hold data about a person, or when asked what is kept about someone.
---

# Personal Data Has a Purpose

> **Every piece of personal data is kept for a written reason, for a written time, in a place a register names, and can be found, exported and deleted by following that register.**

Start with a story. A small team builds an app with the help of an agent. Nobody ever says the words "personal data", so the agent never raises it: it adds a `phone_number` column, a free-text notes field, an uploads folder, an error tracker. A year later a user asks, "what do you have about me?" Nobody can answer without reading the whole codebase, and nobody can say whether deleting the user's row deletes everything, because nobody wrote down where the rest is.

Personal data is easy to collect by accident and hard to find afterwards. The remedy is to make a decision about every piece of it at the moment it appears, to write the decision down where agents and developers will meet it, and to keep that writing from going stale by checking it against the thing it describes.

This principle is a way of designing, not legal advice. Which laws apply to a project, and what they demand, is for the people responsible for the project to find out.

## Scope

**Personal data** is anything that identifies a person or can be tied to one: a name, an address, a sign-in log with an IP address, a free-text note that mentions someone. A fact that cannot be tied to anyone is not personal data, but "cannot" is a decision, and the register records it.

Other principles cover the neighbouring questions: [data minimization](../data-minimization/README.md) says to store references to people rather than copies of them, [protected sensitive data](../protected-sensitive-data/README.md) says how to protect values if the database leaks, and [nothing fails silently](../../shared/nothing-fails-silently/README.md) says that error reports carry no personal data. What to do after a breach is not covered; it is expected knowledge.

## The rules

### Why it is kept, and for how long

1. **Every kind of personal data has a written purpose.** "Sign-in records with IP addresses, kept ninety days, to investigate account takeovers" is a fine entry. Keeping data for security or for debugging is a valid purpose, once it is written down.
2. **Every kind of personal data has a written retention period**, a length of time or "while the account lasts", and what happens at the end: deleted or anonymised.
3. **Expiry is automatic.** When the period is up, the data is deleted or anonymised by a job, and a test proves the job does it.

### The register

4. **The repository holds a personal data register**: one keyed entry per place personal data lives, with sections for each kind of place (database columns, files, outside services, logs and error reports, backups).
5. **Every database column is sorted in the register** as personal data, may contain personal data, or not personal data. A test lists the columns of the real schema and fails on any column that is not sorted, naming it: "this column is not sorted: is it personal data?"
6. **Everything the register names as a column exists.** A column that was dropped or renamed leaves the register, so the register never describes a database that is gone.
7. **The sorting lives in the register, not in comments on the columns**, which are for other notes.
8. **Every file store, outside service, log and error report, and backup that holds personal data has an entry in the register**. These are written down and read by people, again whenever one is added or changed; no test can list them.
9. **A free-text field is marked as possibly holding personal data, with how it is likely used** ("staff notes, may mention other people by name"), so that whoever answers a request for data knows to look there.

### Finding, exporting and deleting

10. **Every place in the register has a step in a written deletion plan.** The plan can be a page of prose; automating it is an upgrade. A new kind of personal data cannot be added without a step, because the check compares the plan with the register.
11. **Every place in the register has a step in a written export plan** for the question "what do you have about me?", checked in the same way.

### Backups

12. **A backup is never edited to remove a person.** It is kept short-lived instead, which is what the next rule writes down.
13. **The lifetime of each backup is written in the register**, so a deletion is complete when the last backup holding the person has expired, and that date can be said aloud.
14. **A list of ids deleted on request is kept, and re-applied after any restore**, so restoring a backup does not bring a deleted person back.

How to build the register, the column test and the plans is in [the register guide](register-guide.md).

## Red flags

- A column, file store or outside service that nobody can say holds personal data or not.
- A retention period of "forever", or none, for sign-in logs, uploads or notes.
- A deletion that removes a row and leaves copies in files, logs, a tracker or a search index.
- A free-text field that nobody can say what people type into.
- A restore from backup that nobody checked against the deleted ids.
- A register that has not changed in a year while the schema has.

**Don't overdo it:**

- **The register is not a list of people.** It describes kinds of data and places, and holds no actual personal data. A register holding real names is itself a leak.
- **Free text is marked, not purged.** Rule 9 asks that it is known to be there, not that every mention of a person in a note can be found and removed by id.
- **A plan can be a page of prose.** The check is that it covers every place, not that it runs by itself.
- **A column that is not personal needs only a section.** Sorting is one line per column.

## What this lens does not decide

- Which law applies, or what it requires of a given project.
- Who may see personal data. That is access control, see [acting on behalf](../acting-on-behalf/README.md).
- How a value is protected if the database leaks. That is [protected sensitive data](../protected-sensitive-data/README.md).
- What to do after a breach.
