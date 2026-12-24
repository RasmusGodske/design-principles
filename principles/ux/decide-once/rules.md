---
type: lookup-reference
title: Decide Once — rules
description: Every rule of Decide Once, each as one statement with its stable key.
---

# Decide Once — rules

The principle has nine rules. The last one says two things that can be broken separately, so it has two keys here.

## Rules

- `decide-once.shared-choice-is-a-question`: A choice about what a person sees or does that more than one page will face is a question on the project's own list of UX decisions.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.question-is-described`: Every question has a description that says what it covers and what it doesn't.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.one-situation-fits`: In every case a question covers, exactly one of its situations fits.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.every-screen-has-an-answer`: Every situation has one answer for each kind of screen the project supports.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.key-names-no-answer`: The key of a UX decision never names its answer.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.key-stays`: The key of a UX decision is never renamed or used again for something else.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.page-points-to-its-decisions`: A page or shared component points, by key, to every UX decision it rests on.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.answer-is-followed`: What is built does what the answers it points to say.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.list-changes-first`: When an answer does not fit a page, the list is changed before the page is built.
  Applies when: the project has pages, screens, modals or components that people use.
- `decide-once.no-exceptions`: No page is allowed to differ from an answer on the list.
  Applies when: the project has pages, screens, modals or components that people use.

## Retired

None yet.
