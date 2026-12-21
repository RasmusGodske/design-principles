---
type: concept-explainer
title: Group by Meaning
description: Why what belongs together on a page is seen as one group at a glance - by space, a shared container or a heading - why every section carries a plain name that says what is in it, and why groups nest no more than two deep. Open before laying out, changing or reviewing any page, screen or modal.
---

# Group by Meaning

> **What belongs together is seen together, every section is named for what it holds, and groups go no more than two deep.**

Start with a story. A builder makes the page for one book in a library tool. Everything the system knows about the book goes on it, in the order the fields happen to come: the title, who has it, the shelf, the date it was added, the last five loans, the author, a button to lend it, the number of copies, a button to correct its details. Every value is right. The librarian still hunts for who has the book, because it sits between the shelf and the date it was added, and nothing on the page says which things belong together.

Next door, a builder who has learnt that cards look tidy puts everything in one. A card called "Details and settings" holds a card for the copies, which holds a card for each copy. Three frames deep, the eye no longer knows which edge belongs to what.

The first page has no groups; the second has groups nobody can name and nest. The remedy is the same for both: put together what is used together, show each group as one, name it plainly, and keep the nesting shallow.

## What a group is here

A group is a set of things on a page that belong together because they serve the same part of the job: the facts about a book, its loans, its copies. A section is a group the page is divided into. A label beside its field, or a pair of buttons, is held together by space alone and is not a section.

## The rules

1. **What belongs together is seen as one group at a glance**, through space, a shared container or a heading. Space is usually enough: the gap between groups is clearly larger than the gap inside one, and the eye does the rest (the principle of proximity). A shared border or background makes a stronger group (the principle of common region), and a card is one way to get it, not the only one. A heading both groups and names.
2. **Every section has a plain name that tells a stranger what is in it before they look.** "Loans", "Copies", "Details". A name that needs "and" is two sections. "General", "Other" or "More" tells nobody anything: the name should carry the scent of what it holds (information scent), so a reader can skip the sections they do not need.
3. **Groups nest no more than two deep.** The sections of a page are the first level; a group inside a section is the second. A third, a card in a card in a section, is where readers lose track of which edge belongs to what. When a third level seems needed, the section is usually a page of its own ([Page Purpose](../page-purpose/README.md) says when).

Which group comes first, and what is left off, is not decided here: that is the order of the page's purpose. And what fits where depends on the screen. On a wide screen, the groups a reader works in take the main column and the facts they only glance at sit in a narrow column beside it; on a phone there is no side, so the glanced-at facts become a short block at the top and the groups follow one after another under their headings. The rules are the same.

## Red flags

- A page that lists its fields in the order the data has them.
- A section named "General", "Other", "More", "Misc", or with an "and" in its name.
- A card in a card in a card.
- Every group in a card, so the page is a wall of frames and nothing stands out.
- Groups that are only told apart by their headings, with the same gap between groups as inside them.
- A section whose heading promises one thing and holds another.

**Don't overdo it:**

- **Not everything needs a frame.** Space and a heading often group better than a border, and leave the page calmer.
- **A page with one section needs no heading for it**; the page's own title names it.
- **A list of records is one group.** Its rows are items, not sections, and need no names of their own.
- **Two levels is a limit, not a target.** Most pages need one.

## How it is checked

A reviewer looks at a picture of the page at each size it is used at, not at its code alone, and asks: could you draw a line around each group? Is the gap between groups larger than the gap inside them? Does each section's name say what is in it, with no "and"? A script can count how deep containers nest on a page and fail past two, and can check that every section has a heading; whether the heading is good is for the reviewer.

## How it relates

- [Page Purpose](../page-purpose/README.md) decides what is on the page and how prominent each thing is, so it decides the order of the groups too, and when a group has become a page of its own. This principle decides how what is there is held together.
- [Explicit Names](../../code/explicit-names/README.md) asks the same of code that the second rule asks of a page: a name that says what it holds.

## What this lens does not decide

- What is on the page, and what comes first: that is the page's purpose.
- What the groups look like: the spacing scale, the border, the colours.
- Which components a project uses to draw a group.

## Where this comes from

The rules restate long-established findings in visual design and usability:

- Grouping by space is the Gestalt principle of proximity: [Proximity principle in visual design](https://www.nngroup.com/articles/gestalt-proximity/).
- Grouping by a shared border or background is the principle of common region: [Containers create groupings](https://www.nngroup.com/articles/common-region/). Cards are one use of it: [Cards: UI-component definition](https://www.nngroup.com/articles/cards-component/).
- A name that lets a reader predict what is behind it is information scent: [Information scent: how users decide where to go next](https://www.nngroup.com/articles/information-scent/).
- On a phone, grouped lists separate sections with headers and space: [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables).

The limit of two levels is a judgement, not a measured number: design systems commonly advise against cards inside cards, and none of these sources sets the count.
