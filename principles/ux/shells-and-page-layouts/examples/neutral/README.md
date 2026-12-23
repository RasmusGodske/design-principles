---
type: binding-rule
title: Shells and page layouts, neutral example
description: An invented library tool with its whole list of shells and page layouts, one guide written out, which page picks what, and a new variant that is decided before a page uses it.
---

# Shells and page layouts, neutral example

A small library tool, invented. Librarians use it at a desk; members use it on their phones.

## The list

| Shell | What stays |
|---|---|
| **Desk shell** | the side menu (Books, Members, Loans), the header with breadcrumbs, who is signed in |
| **Phone shell** | a bar at the bottom (Search, My loans, Me) |
| **Sign-in shell** | the library's name and a way to get help |

The desk shell and the sign-in shell show the library's name with the same shared part.

| Page layout | For | Variants | Fits in |
|---|---|---|---|
| **List page layout** | many things of one kind | plain, with tabs, with figures on top | desk shell |
| **One-thing page layout** | one thing and its parts | plain, with tabs | desk shell |
| **Form page layout** | adding or changing one thing | one form only | desk shell |
| **Floor plan page layout** | moving shelves on a map of the room; lives with the part that knows about shelves | one form only | desk shell |
| **Phone list page layout** | many things of one kind, under a thumb | one form only | phone shell |
| **Phone one-thing page layout** | one thing | one form only | phone shell |
| **Small form page layout** | a few fields and one button | one form only | sign-in shell |

## Which page picks what

| Page | Shell | Page layout |
|---|---|---|
| Books | desk | list, plain |
| Loans | desk | list, with tabs (out now, late, returned) |
| A book | desk | one thing, plain |
| Add a book | desk | form |
| My loans | phone | phone list |
| Sign in | sign-in | small form |

Move from Books to a book: the menu and the header stay where they are. The breadcrumbs now say "Books / The Sea Garden", because the page told the shell. Everything inside is new.

## A guide

```
List page layout

For: finding one thing among many, and opening it.
Not for: one thing with a short list on it. Use the one-thing page layout.

What goes where
  top left       the title, and one line saying what the list holds
  top right      the page's own buttons, the main one last
  below          the filters
  then           the table, or the empty state

Variants
  plain                 the normal choice
  with tabs             the same kind of thing, in two to four groups that people work through one at a time
  with figures on top   up to four numbers that people act on. Not for numbers that are only nice to have.

Fits in: the desk shell. On a phone, use the phone list page layout.
```

## When nothing fits

A librarian wants to see which days next month are busy. Somebody starts on the page and finds that a list does not show it.

```
Missing: a page that shows things by day.
Came closest: the list page layout. A list by date hides the empty days, and those are the ones they look for.
Proposed: a new calendar page layout. Not a variant of the list, since nothing in it is the same.
```

It is decided, and put on the list with a guide. Then the page is built.

## What fails

- The page for a member puts its buttons under the name, though the one-thing page layout has them at the top right.
- The loans page moves its filters to the left, in a "list with a side panel" that is in no guide.
- The list page layout asks whether it is in the desk shell, and hides a button if it is not.
- The side menu jumps to the top each time a book is opened, because every page brings its own shell.
