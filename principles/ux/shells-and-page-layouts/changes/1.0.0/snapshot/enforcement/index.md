---
type: index
title: Shells and Page Layouts — enforcement
description: How each rule of Shells and Page Layouts can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing, and what a script cannot say about the right choice.
---

# Shells and Page Layouts — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `shells-and-page-layouts.every-page-has-both`: a script fails a page that names no shell, or whose outermost element is not a page layout; old pages are on a list that only gets shorter.
- `shells-and-page-layouts.picked-from-the-list`: the same script fails a shell or page layout that is not on the project's list.
- `shells-and-page-layouts.shell-stays-in-place`: a browser test scrolls the menu, opens another page, and finds the menu where it was.
- `shells-and-page-layouts.each-has-a-guide`: a script fails an entry on the list that has no guide.
- `shells-and-page-layouts.variants-are-fixed`: the variant is one of a few named choices, so a page that asks for another fails to build.
- `shells-and-page-layouts.variants-are-in-the-guide`: a script compares the names of the variants with the guide.
- `shells-and-page-layouts.page-layout-does-not-know-its-shell`: a lint fails a page layout that imports a shell or asks where it is.
- `shells-and-page-layouts.guide-says-where-it-fits`: a script fails a page layout's guide that names no shell it fits in.

## Needs review

- `shells-and-page-layouts.shell-holds-what-stays`: a reviewer asks of each thing in a changed shell whether it should still be there on the next page.
- `shells-and-page-layouts.page-layout-holds-what-belongs-to-the-page`: a reviewer looks for things in a page layout that are the same on every page.
- `shells-and-page-layouts.shells-share-their-parts`: a reviewer reads a new or changed shell beside the others for copied parts.
- `shells-and-page-layouts.new-is-decided-first`: when a change adds a shell, a page layout or a variant, a reviewer looks for the decision behind it.

## Not worth enforcing

(none)

## The right choice

A script can say that a page uses a page layout from the list. It cannot say that it is the right one. For a new page, give a reviewer the page's purpose, a picture of the page and the guides, and ask which page layout they would have picked. It costs little, since it runs only for pages that are new or have changed page layout.
