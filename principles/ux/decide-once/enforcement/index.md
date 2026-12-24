---
type: index
title: Decide Once — enforcement
description: How each rule of Decide Once can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Decide Once — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `decide-once.question-is-described`: a script fails a question whose description lacks what it covers or what it doesn't.
- `decide-once.every-screen-has-an-answer`: the same script fails a situation with no answer for one of the project's kinds of screen.
- `decide-once.key-stays`: a script compares the list with the one on the main branch, and fails a key that is gone without being retired.
- `decide-once.page-points-to-its-decisions`: a script fails a key that is not on the list, and a shared component that is an answer can't be used without naming its situation; what a page left out is for a reviewer.

## Needs review

- `decide-once.shared-choice-is-a-question`: a reviewer asks whether a changed page made a choice that the next page will face too.
- `decide-once.one-situation-fits`: a reviewer tries cases at the edges of a new question, and asks whether the situation a page names is true.
- `decide-once.key-names-no-answer`: a reviewer imagines another answer and asks whether the key would still be true.
- `decide-once.answer-is-followed`: a reviewer lays each answer beside a picture of the page.
- `decide-once.list-changes-first`: a reviewer who sees something built that the list has no answer for asks for the change to the list that came first.
- `decide-once.no-exceptions`: a reviewer who finds a reason to differ on a page asks for a change to the list instead.

## Not worth enforcing

(none)

## Show that the reviewer sees it

Before a rule counts as held by a reviewer, give the reviewer a page that is known to break it, without a hint, and see that it is found. Keep that page and use it again when the reviewer changes. Ask for a written yes or no for every key a page points to: a reviewer who only reports what is wrong looks the same whether they found nothing or did not look.
