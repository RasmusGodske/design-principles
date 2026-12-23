---
description: A new principle, Shells and Page Layouts - every page is one shell that stays and one page layout, both picked from the project's own list with a guide for each, and something new is decided before a page uses it.
---

## What changed

A new principle in the ux family, Shells and Page Layouts. A page is a frame that stays when you move between pages (the shell) and the arrangement of this one page inside it (the page layout). Both are picked from the project's own list, and each has a guide. A page layout has a few fixed variants and does not know which shell it is in. Shells may look different but share their parts. When nothing fits, something new is decided first. The eight rules have twelve keys. A neutral example shows a whole list and one guide, and another page shows how to make a shell stay in one stack.

It takes over the rule about shared page layouts from Same Thing, Same Way, which is retired there.

## Why

A shared layout was already asked for, but not which layouts count, where one reads how to use them, or what the difference is between the frame and the inside. Builders then arrange each page themselves. Two words and a list give people and agents something to point at: which shell, and which page layout?

## How to migrate

1. Add a coverage file for each of the twelve rules (`design-principles coverage init`). A project with no pages or screens marks them not applicable. What the file for the retired rule about shared layouts said is a good start for the first two.
2. Write the list: the shells and the page layouts there are today. Expect to find some that are nearly the same, and merge them.
3. Write a guide for each, short is fine.
4. Make the shell stay when a person moves between pages. This is often one change in how pages name their frame.
5. Turn on the check that every page has both, with the pages that do not yet on a list that only gets shorter.
6. Say who decides when something new is needed.

## How to enforce

A script can check `shells-and-page-layouts.every-page-has-both`, `shells-and-page-layouts.picked-from-the-list`, `shells-and-page-layouts.each-has-a-guide`, `shells-and-page-layouts.variants-are-in-the-guide`, `shells-and-page-layouts.page-layout-does-not-know-its-shell` and `shells-and-page-layouts.guide-says-where-it-fits`. A type can hold `shells-and-page-layouts.variants-are-fixed`, and a test in a browser `shells-and-page-layouts.shell-stays-in-place`. The other four need review: `shells-and-page-layouts.shell-holds-what-stays`, `shells-and-page-layouts.page-layout-holds-what-belongs-to-the-page`, `shells-and-page-layouts.shells-share-their-parts` and `shells-and-page-layouts.new-is-decided-first`. The enforcement pages give the ideas; none is built yet.
