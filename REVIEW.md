---
type: binding-rule
title: Reviewing a change
description: How a change to this repository is reviewed, by an agent or a person - through lenses, each a fixed checklist; what the reviewer reads, how its answers become one comment and one verdict, and what the author does with it.
---

# Reviewing a change

A review checks that a change follows **this repository's own rules**. The reviewer brings no rules of its
own: everything it checks is written down in `skills/writing-design-principles/SKILL.md` (the writing guide)
and in the lenses below, which the author reads too. When a review misses something, the fix is a change to
those, never a cleverer reviewer.

A review should give the same answer on the same commit. So a review is a set of **lenses** (one file each in
[`review/lenses/`](review/lenses/)): each is a fixed, numbered checklist with the triggers that say when it
applies. Every point is answered `followed`, `not_followed` or `not_applicable`, with the file and line; nothing
else is a finding.

## The lenses

| Lens | Checks | Runs when a change touches |
|---|---|---|
| [agnostic text](review/lenses/agnostic-text.md) | The principle text names no project and no stack; a stranger would understand every example | principle pages, examples, change files |
| [rule keys](review/lenses/rule-keys.md) | One clear statement per rule; keys stable, prefixed, never reused; prose never uses keys; enforcement sorted | `rules.md`, `enforcement/` |
| [versions](review/lenses/versions.md) | A change file with its sections; the proposed bump is right; no hand-edited versions or snapshots | any principle file, `changes/` |
| [writing guide](review/lenses/writing-guide.md) | The three parts, in the right places; enforcement stays a suggestion; examples per framework live in their folder | principle folders |
| [tooling](review/lenses/tooling.md) | A change to the CLI, the scripts or the workflows comes with tests and keeps their promises | `cli/`, `scripts/`, `.github/`, `test/` |
| [correctness and scope](review/lenses/correctness-and-scope.md) | The change does what the pull request says, and nothing is lost or changed unsaid | every change |

## How a review runs

1. **Plan** (`scripts/review-plan.mjs`, no model). From the base, the head and the lenses' triggers it decides
   which lenses apply and writes the diff, the plan and the reviewer's brief under `.review/`. The same commits
   always give the same plan.
2. **Review** (`.github/workflows/review.yml`). One Claude Code run with **read-only tools** (Read, Grep, Glob):
   no command, no network, no edit. It reads the brief, the diff and the lens files and answers every point of
   every applicable lens.
3. **Comment.** One comment with the findings (each a point not followed, by file and line, naming its lens and
   point) and the verdict as the last line: `VERDICT: GOOD-TO-GO` or `VERDICT: NEEDS-FIXING`. A gate reads only
   that line.

The review runs only for pull requests opened by the repository's owner or by the workspace agents' GitHub App
(the author's user id is checked, not only the login), on `pull_request` and never `pull_request_target`, so a
pull request from a fork never reaches the secret. If the secret `CLAUDE_CODE_OAUTH_TOKEN` is not saved, the
job fails with a clear message; it never passes silently.

## What the author does with it

- **A finding**: fix it, or answer it in the pull request.
- **A suggestion** (a lens point that is missing, a rule that should exist): add it to the lens in the same
  pull request when it is small; otherwise raise it with the owner.

## Changing how reviews work

A point is worth adding when a review missed something real. Add the point to the lens it belongs to, with the
rule it restates, and run the plan on the commit that was missed.
