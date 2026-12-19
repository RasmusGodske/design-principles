---
description: A new principle, Page Purpose - every page, screen and modal states who comes, the one job and the reasons in order, and how easy each thing is to find and do follows that order.
---

## What changed

A new principle, Page Purpose, with four rules: the first principle about what a person sees rather than how code is shaped. Every page and modal has a written purpose kept next to it; the purpose names who comes, the one job they come to do, and their reasons for coming in order; how quickly something is found and how few steps it takes follow that order, down to not being on the page when it serves no reason; and all the reasons serve one job. It holds on a wide screen and on a phone alike. A neutral example shows purposes for a list page, an entity's page, a modal, and one that fails.

## Why

A builder with nothing to go on copies the nearest page or shows everything it can: a form for a rare task left open on top of a list, a settings page holding everything the account can do. Both pass every code check. A few lines written before the page is built give the builder something to build from and a reviewer something to hold the page against.

## How to migrate

1. Add a coverage file for each of the four rules (`design-principles coverage init`); a project with no pages, screens or modals marks them not applicable.
2. Choose where purposes live: a block at the top of a page's file, or a file in its folder.
3. Write a purpose for every new page and modal before it is built; put the existing pages without one on a list that only shrinks, and write theirs when they are next changed.
4. Have the review look at a picture of each new or changed page beside its purpose.

## How to enforce

Two rules can be checked mechanically (the purpose exists, and has its parts); two need review, and the review must see the page, not only its code. The enforcement pages give the idea; none is built yet.
