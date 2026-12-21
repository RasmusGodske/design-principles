---
type: concept-explainer
title: Register guide
description: How to meet the rules of the personal-data-has-a-purpose principle - the shape of the register, the column test, marking free text, writing the deletion and export plans, and handling backups.
---

# Register guide

How to meet the [rules](README.md). The rules fix what must be true; the shape of the register and the plans is a choice.

## The register

One file in the repository, with one section for each kind of place personal data lives, and one keyed entry for each place. An entry says:

- **what** is kept (the kind of data, never a value),
- **why** (the purpose),
- **for how long** (the retention period, and what happens at the end: deleted or anonymised),
- **its step** in the deletion plan and in the export plan.

A [neutral example](examples/neutral/README.md) shows a small one. Sections:

| Section | How it is kept honest |
|---|---|
| **Database columns** | A test: every column of the real schema is sorted, and everything named exists. |
| **Files** (uploads, generated documents) | Written and reviewed. |
| **Outside services** (push, email sender, error tracker, analytics) | Written and reviewed: what is sent, and where it can be deleted. |
| **Logs and error reports** | Written and reviewed: what they hold and for how long. |
| **Backups** | Written and reviewed: how long each is kept. |

A column that holds no personal data has a place too: a section of columns that are **not personal**. That section is what makes the test possible: a column is either sorted somewhere or the test fails.

## The column test

The test starts from an empty database, runs every migration, and lists every table and column of the result. Then, for each column:

1. It is named in the register under *personal*, *may contain personal data*, or *not personal*; if not, the test fails and says which column, in words a person can act on.
2. Every column the register names exists in the schema; if not, the test fails and says which entry is stale.

Run on a project that has never had a register, it fails on every column. That is the first run's lesson: the list of failures is the work, and it is done once, with the existing columns written into a baseline that only shrinks.

The same test serves [protected sensitive data](../protected-sensitive-data/README.md): each column gets two answers, personal or not, and sensitive or not. One pass over the schema, two decisions.

Keep the sorting in the register file, not in comments on the columns. Column comments are used for other notes (a retired column, a unit), and a test that parses free comments for a keyword breaks silently when the wording changes.

## Marking free text

A field that accepts what people type can hold anything. Its entry says **may contain personal data** and how it is likely used: "staff notes about customer calls, may name the customer's colleagues". It is not purged by default. The mark exists so that someone answering a request knows to look there.

## Purposes and retention

A purpose says why the data is kept and who it serves. "In case we need it" is not one. "To investigate a sign-in that was not the user's" is. A security or debugging purpose is fine, kept as short as it can be.

A period is a length of time and a consequence: "ninety days, then the address is cleared". Pair each with an expiry job and a test that sets the clock past the period and sees the data gone.

## The plans

**Deletion plan:** a page of steps, one for each register entry, in the order to do them: "remove the row; delete the files under the user's folder; ask the email service to remove the contact; the error tracker keeps nothing identifying (see the entry); backups expire on their own, in at most thirty days". The check compares the register's keys with the plan's keys both ways, so a new entry without a step fails, and a step for an entry that is gone fails.

**Export plan:** the same, answering "what do you have about me?": for each entry, how to find the person's data and in what shape it is handed over.

## Backups

A backup is a copy of the whole store at a moment. Editing it to remove one person is fragile and rarely done correctly, so the principle does not ask for it. It asks for two things:

- Keep backups **short-lived**, and write the lifetime in the register. A deletion is complete when the last backup that held the person expires; the register can say that date.
- Keep **a list of the ids deleted on request**, with the date, and re-apply it after any restore, so restoring does not resurrect a deleted person. The list holds ids, not names; see [data minimization](../data-minimization/README.md).

## Adding something that may hold personal data

1. Add the column, file, service or log.
2. The test fails, or a reviewer asks: sort it.
3. If personal: write purpose, period and expiry; add steps to both plans.
4. If it is free text: mark it and say how it is used.
5. If it is also sensitive: continue in [protected sensitive data](../protected-sensitive-data/README.md).

## When data is already there

For a project with years of data and no register, start with the column test and a baseline, then write the register for the places with the most people in them, and the plans last. A partial register that the test keeps true is worth more than a full one that is not checked.
