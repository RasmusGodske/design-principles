---
description: A new principle, Same Thing, Same Way - pages use the shared components and a few shared layouts, anything new says why, and the same thing has the same name and place everywhere.
---

## What changed

A new principle, Same Thing, Same Way, with five rules: a page is built from the shared components, not raw building blocks of its own; every page uses one of a few shared page layouts; a new shared component or layout names the closest existing one and why it was not enough; the same act has the same name on every page; and a page's own actions sit in the one place the project agreed. The expensive check, whether something new duplicates the catalogue, runs only when the catalogue grows. It links the guidance it restates (consistency and standards, design systems). A neutral example shows the layouts, one name per act, and a new component that says why.

## Why

In a fresh project builders copy the nearest page, and the first page is often a one-off: its own list, its own buttons. Telling builders to reuse what exists does not hold; nothing fails when they do not. In a project that is already consistent, builders copy good pages; in a fresh one they need the rule.

## How to migrate

1. Add a coverage file for each of the five rules (`design-principles coverage init`); a project with no pages, screens, modals or components marks them not applicable.
2. Name the shared layouts, and put pages that use none on a list that only shrinks.
3. Add the lint for raw building blocks outside the shared components, with today's uses on a list that only shrinks.
4. Have a review hold every new shared component or layout against the catalogue.
5. Agree once on the words for common acts and on the place for a page's own actions, write both down, and have the review check changed pages against them.

## How to enforce

`same-thing-same-way.shared-components-only` and `same-thing-same-way.shared-layouts` can be checked mechanically. `same-thing-same-way.new-says-why` needs review, run only when the catalogue grows; `same-thing-same-way.same-name` and `same-thing-same-way.same-place` need review on pictures of the pages. The enforcement pages give the idea; none is built yet.
