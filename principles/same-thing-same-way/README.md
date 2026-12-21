---
type: concept-explainer
title: Same Thing, Same Way
description: Why pages are built from the project's shared components and a few shared page layouts, why a new component or layout says which existing one came closest and why it was not enough, and why the same kind of thing has the same name and place everywhere. Open before building, changing or reviewing any page, screen, modal or shared component.
---

# Same Thing, Same Way

> **What is the same looks the same, is called the same and sits in the same place, on every page. Pages are built from the shared components and a few shared layouts, and anything new says why the existing one was not enough.**

Start with a story. A fresh project has a good set of shared components: a table, a filter bar, a page header, an empty state. The builder of the first list page makes its own list and its own buttons by hand. The next builder copies that page, because it is the nearest example. By the tenth page there are three kinds of delete button, "Remove" on one page and "Delete" on another, actions at the top of some pages and the bottom of others, and the shared table is used nowhere. A note telling builders to reuse what exists did not help: nothing failed when they did not.

## The rules

1. **A page is built from the project's shared components, not from raw building blocks of its own.** The buttons, fields, tables and dialogs on a page are the shared ones. The raw elements they are made of, the plain button, field or table the platform offers, appear only inside the shared components. This closes the most common way consistency is lost: the quick one-off.
2. **Every page uses one of the project's shared page layouts.** A few layouts cover most pages: one for a list of things, one for a single thing and its parts, one for a working surface or a form. A new page picks one. A new layout is made only when none fits, and says why, like a new component. Builders copy well when there is something good to copy.
3. **A new shared component or layout names the closest existing one, and why it was not enough.** One line, on its own page. Either the reason holds, or the existing one should have been used or extended.
4. **The same kind of thing has the same name and the same place on every page.** Deleting is "Delete" everywhere, not "Remove" on one page and "Discard" on the next for the same act. A page's own actions sit in one agreed place: on a wide screen often the top right, on a phone often a bar within reach of the thumb. The project decides once, and every page follows. And different things look different: an action that destroys does not look like one that saves.

## Red flags

- A plain button, field or table written straight into a page.
- A list page that does not use the shared table, filters or empty state, though they exist.
- A new component that looks like an existing one with a different colour or size.
- A page that invents its own header, or puts its actions somewhere no other page does.
- Two words for the same act, or one word for two different acts.

**Don't overdo it:**

- **A new component is fine when nothing fits.** The rule asks for the reason, not for its absence.
- **A layout is a frame, not a cage.** What goes inside it is the page's own; [Group by Meaning](../group-by-meaning/README.md) decides that.
- **Follow the platform's conventions where the project has none of its own.** People bring their habits from everything else they use.

## How it is checked

A script fails a page that uses raw building blocks instead of the shared components, and a page that does not sit in one of the shared layouts. The expensive check is the one that needs judgement: does the new component duplicate an existing one? It runs only when the catalogue of shared components or layouts grows in a change. A script fails a new entry whose page does not name its closest existing one; a reviewer then holds the new entry against the catalogue. No new entry, no review, and nothing spent. Names and places are checked by a reviewer looking at pictures of the pages side by side.

## How it relates

- [Component Packages](../component-packages/README.md) decides where shared components live, that a new generic one is proposed before it is built, and that the copies it replaces are deleted. This principle decides that pages use them.
- [Page Purpose](../page-purpose/README.md) picks what a page is for; the layout it sits in follows from the kind of page it is.
- [Group by Meaning](../group-by-meaning/README.md) decides how what is inside the layout is held together.

## What this lens does not decide

- Which components and layouts a project has, or what they look like.
- Where exactly the agreed place for a page's actions is.

## Where this comes from

- The fourth of the ten usability heuristics, consistency and standards: people should not have to wonder whether different words, situations or actions mean the same thing, and a design follows platform and industry conventions: [10 usability heuristics for user interface design](https://www.nngroup.com/articles/ten-usability-heuristics/).
- A design system is a set of standards for managing design at scale with reusable components and patterns: [Design systems 101](https://www.nngroup.com/articles/design-systems-101/).
