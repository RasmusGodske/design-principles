---
type: lookup-reference
title: UX principles
description: 'The ux family: principles for what a person sees and does on a page, with which lens applies when and how they relate.'
---

# UX principles

These principles are about **what a person sees and does**: what a page is for, how it is grouped, what it shows when things go wrong, how an action answers, how mistakes are prevented. They apply to any project with screens a person uses. A project adopts this family by name (see the coverage format); a project that says nothing adopts it.

These are **lenses**, like all the principles here: ways of looking at a design or a diff, not procedures, and agnostic of any project and stack. Each principle has a directory beside this file with the full doc (`README.md`), deeper sub-docs, rules, enforcement suggestions and worked examples. Read this index, decide which lens applies, then read only that principle's `README.md`. [The map of all families](../README.md) says which family a principle belongs to and how to pick one for a new principle.

## The principles

| Principle | One-line | Governs | Doc |
|---|---|---|---|
| **Page Purpose** | Every page, screen and modal says who comes, the one job they come to do and their reasons in order; how easy each thing is to find and do follows that order, and what serves no reason is not there. | What a *page* is for, and what is prominent on it | [page-purpose/](./page-purpose/README.md) |
| **Group by Meaning** | What belongs together on a page is seen as one group at a glance, through space, a shared container or a heading; every section has a plain name that says what is in it; groups nest no more than two deep. | How what is on a *page* is held together and named | [group-by-meaning/](./group-by-meaning/README.md) |
| **Every State Is Designed** | Every page and shared component lists the states it can be in; empty views say why and what next, anything unavailable says why, errors say what did not happen and what to do, and pages hold with long values and many items. | The *unhappy path*: loading, empty, blocked, failed, crowded | [every-state-is-designed/](./every-state-is-designed/README.md) |
| **Every Action Answers** | While an action runs it shows it is running, and when it ends the person sees what happened, where they did it. | Feedback on what a person *does* | [every-action-answers/](./every-action-answers/README.md) |
| **Mistakes Are Hard to Make** | Fields show what is expected, offer choices where the answers are fixed, check before sending with the server's rules, and forgive the obvious; the effort to confirm an action grows with the damage it can do. | Preventing *errors* before they happen | [mistakes-are-hard-to-make/](./mistakes-are-hard-to-make/README.md) |
| **Shells and Page Layouts** | Every page is one shell, the frame that stays when you move between pages, and one page layout, how this page is arranged; both are picked from the project's own list, each has a guide, and something new is decided first. | The *frame* around a page and its *arrangement* | [shells-and-page-layouts/](./shells-and-page-layouts/README.md) |
| **Decide Once** | A choice that more than one page will face is a question on the project's own list, answered once for each situation and kind of screen; every page points by a stable key to the UX decisions it rests on, and none gets an exception. | The *recurring choices* inside a page | [decide-once/](./decide-once/README.md) |
| **Same Thing, Same Way** | Pages are built from the shared components; anything new says which existing one came closest and why it was not enough; the same act has the same name, and a page's actions the same place, everywhere. | *Consistency* across pages | [same-thing-same-way/](./same-thing-same-way/README.md) |

## Which lens, when

| You are… | Reach for |
|---|---|
| Building, changing or reviewing a page, a screen or a modal, or deciding what goes on it and how prominent | Page Purpose |
| Laying out a page, a screen or a modal: what goes together, what each section is called, how deep groups go | Group by Meaning |
| Building or reviewing a page or shared component beyond its tidy case: loading, empty, unavailable, failed, many items | Every State Is Designed |
| Wiring a button, form, switch or drag to something that takes time or can fail | Every Action Answers |
| Building a form or field, or an action that removes or changes data for good | Mistakes Are Hard to Make |
| Starting a new page, changing the menu or header around pages, or adding a shell, a page layout or a variant | Shells and Page Layouts |
| Choosing how to show or do something that the next page will face too: a list, a form, a confirmation, a message | Decide Once |
| Choosing what a page is built from, naming its actions, or adding a shared component | Same Thing, Same Way |

## How they relate

They compose rather than compete — each makes a different claim:

- **Page Purpose** is the first lens on what a person sees rather than how code is shaped: every page states who comes, the one job and the reasons in order, and that order decides what is easiest to find and do. Data-view decides where what a page shows is put together; this lens decides what it should show at all.
- **Group by Meaning** follows page-purpose: once the purpose has decided what is on a page and in what order, this lens decides how it is held together (by space, a container or a heading), what each section is called, and how deep groups may go.
- **Every State Is Designed** takes the page whose purpose and groups are settled and asks for the cases nobody tested: loading, the three kinds of empty, what may not be used and why, what failed, and too much data. It keeps its list of states beside the page's purpose, and leaves recording an unexpected failure to nothing-fails-silently.
- **Every Action Answers** is the moving counterpart of every-state-is-designed: states are what a page shows at rest, this is what it shows when a person does something, while it runs and when it ends. It uses the busy state and the error wording that every-state-is-designed defines.
- **Mistakes Are Hard to Make** comes before every-action-answers and every-state-is-designed: they say what a person sees after an action and when it fails; this lens makes the wrong value hard to enter and puts effort in front of what cannot be taken back. Safe-deletion decides how deletion works underneath.
- **Shells and Page Layouts** is the first choice after page-purpose: the purpose says what kind of page it is, and this lens says to pick a frame and an arrangement from the list instead of making them up. Group-by-meaning works inside the page layout.
- **Decide Once** does for the choices inside a page what shells-and-page-layouts does for the frame and the arrangement: a short list of the project's own, picked from, and changed before a page differs. Every-state-is-designed, every-action-answers and mistakes-are-hard-to-make say what must be there; how the project shows it is a question for that list.
- **Same Thing, Same Way** is what pages have in common in their details: every page uses the shared components, the same words and the same place for its actions. Shells-and-page-layouts does that for the frame and the arrangement. Component-packages decides where those components live and how a new one is proposed; this lens decides that pages use them, and decide-once when to use which.
