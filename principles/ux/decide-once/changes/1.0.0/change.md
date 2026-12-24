---
description: A new principle, Decide Once - a choice that more than one page will face is a question on the project's own list, answered once per situation and kind of screen, and every page points by a stable key to the UX decisions it rests on.
---

## What changed

A new principle in the ux family, Decide Once. A project keeps a list of UX decisions. Each is a question with a description, the situations it can come up in, and an answer for each kind of screen. A key such as `form-placement.small@phone` names the question, the situation and the screen, never the answer. Pages and shared components point to the decisions they rest on, so that a changed answer leads to every place that has to follow. A page gets no exception; the list is changed first. The principle gives no answers and names no question that a project must have.

A neutral example shows a list with five questions many projects meet. A second shows one way to enforce it in one stack.

## Why

Same Thing, Same Way asks for the shared components, but not when to use which. So one short form opens in a dialog, the next on a page of its own, and a third unfolds in the page, each with a sensible reason. When somebody then decides how it should be, nothing says which pages made that choice.

## How to migrate

1. Add a coverage file for each of the ten rule keys (`design-principles coverage init`). A project with no pages or screens marks them not applicable.
2. Name the kinds of screen the project supports.
3. Look through the pages for something that is solved in two ways. Those are the first questions. The neutral example has five to compare with.
4. Decide the answers, and write down what each question covers and doesn't.
5. Let new and changed pages point to their UX decisions. The others go on a list that only gets shorter.
6. Say who decides when something is missing.

## How to enforce

A script can check `decide-once.question-is-described`, `decide-once.every-screen-has-an-answer` and `decide-once.key-stays`, and the keys that `decide-once.page-points-to-its-decisions` asks for; a shared component can ask for its own. The other six need review: `decide-once.shared-choice-is-a-question`, `decide-once.one-situation-fits`, `decide-once.key-names-no-answer`, `decide-once.answer-is-followed`, `decide-once.list-changes-first` and `decide-once.no-exceptions`. The enforcement pages give the ideas; none is built yet.
