---
type: concept-explainer
title: Same Thing, Same Way
description: Why pages are built from the project's shared components, why a new component or layout says which existing one came closest and why it was not enough, and why the same act has the same name, and a page's actions the same place, everywhere. Open before building, changing or reviewing any page, screen, modal or shared component.
---

# Same Thing, Same Way

> **What is the same looks the same, is called the same and sits in the same place, on every page. Pages are built from the shared components, and anything new says why the existing one was not enough.**

Start with a story. A fresh project has a good set of shared components: a table, a filter bar, a page header, an empty state. The builder of the first list page makes its own list and its own buttons by hand. The next builder copies that page, because it is the nearest example. By the tenth page there are three kinds of delete button, "Remove" on one page and "Delete" on another, actions at the top of some pages and the bottom of others, and the shared table is used nowhere. A note telling builders to reuse what exists did not help: nothing failed when they did not.

## The rules

1. **A page is built from the project's shared components, not from raw building blocks of its own.** The buttons, fields, tables and dialogs on a page are the shared ones. The raw elements they are made of, the plain button, field or table the platform offers, appear only inside the shared components. This closes the most common way consistency is lost: the quick one-off.
2. **A new shared component or layout names the closest existing one, and why it was not enough.** One line, on its own page. Either the reason holds, or the existing one should have been used or extended. For the frame around a page and the way a page is arranged, [Shells and Page Layouts](../shells-and-page-layouts/README.md) goes further: a new one is decided before a page uses it.
3. **The same act has the same name on every page.** Deleting is "Delete" everywhere, not "Remove" on one page and "Discard" on the next for the same act.
4. **A page's own actions sit in the one place the project agreed for them.** On a wide screen that is often the top right; on a phone, often a bar within reach of the thumb. The project decides once, and every page follows.

## Red flags

- A plain button, field or table written straight into a page.
- A list page that does not use the shared table, filters or empty state, though they exist.
- A new component that looks like an existing one with a different colour or size.
- A page that puts its actions somewhere no other page does.
- Two words for the same act.

**Don't overdo it:**

- **A new component is fine when nothing fits.** The rule asks for the reason, not for its absence.
- **Follow the platform's conventions where the project has none of its own.** People bring their habits from everything else they use.

## How it is checked

A script fails a page that uses raw building blocks instead of the shared components. The expensive check is the one that needs judgement: does the new component duplicate an existing one? It runs only when the catalogue of shared components or layouts grows in a change. A script fails a new entry whose page does not name its closest existing one; a reviewer then holds the new entry against the catalogue. No new entry, no review, and nothing spent. Names and places are checked by a reviewer looking at pictures of the pages side by side.

## How it relates

- [Component Packages](../../code/component-packages/README.md) decides where shared components live, that a new generic one is proposed before it is built, and that the copies it replaces are deleted. This principle decides that pages use them.
- [Shells and Page Layouts](../shells-and-page-layouts/README.md) decides the frame around a page and how the page is arranged inside it. This principle decides what the page is built from, what things are called and where its actions sit.
- [Page Purpose](../page-purpose/README.md) picks what a page is for.
- [Group by Meaning](../group-by-meaning/README.md) decides how what is on the page is held together.

## What this lens does not decide

- Which components a project has, or what they look like.
- Where exactly the agreed place for a page's actions is.

## Where this comes from

- The fourth of the ten usability heuristics, consistency and standards: people should not have to wonder whether different words, situations or actions mean the same thing, and a design follows platform and industry conventions: [10 usability heuristics for user interface design](https://www.nngroup.com/articles/ten-usability-heuristics/).
- A design system is a set of standards for managing design at scale with reusable components and patterns: [Design systems 101](https://www.nngroup.com/articles/design-systems-101/).
