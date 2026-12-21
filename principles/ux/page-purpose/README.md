---
type: concept-explainer
title: Page Purpose
description: Why every page, screen and modal carries a short written purpose next to it - who comes to it, the one job they come to do, and their reasons in order - and how that order decides what is easiest to find and do, what sits one step away, and what is left off. Open before building, changing or reviewing any page, screen or modal.
---

# Page Purpose

> **Every page says who comes to it, the one job they come to do, and their reasons for coming, in order. The order decides how easy each thing is to find and do, and anything that serves no reason is not on the page.**

Start with a story. A builder is asked for the page that lists a library's books. It puts a form for adding a book at the top, always open: a title field, an author field, a Save button. Below it, the books. The code is fine. But nearly every visit is to find a book and open it; a book is added a few times a week. On every visit the form takes the top of the page, and the reader has to look past it to do what they came for.

Next door, the account page. It holds everything the account can do: the ways to sign in, a second factor in four variants, every session with a button to end it, a form to change the password, a form to reset it. Half the buttons are greyed out. It is one long page, and nobody can say what it is for.

Both are the same failure. Nobody decided what the page was for before building it, so the builder copied the nearest page it could find, or showed everything it could. The remedy is a few lines, written before the page is built and kept next to it, that the builder builds from and a reviewer holds the page against.

## What a page is here

Anything a person lands on and acts in: a page in a browser, a screen in a phone app, a modal or a dialog, a panel that takes over part of the screen. A modal is a small page. It gets a purpose too, usually a single line.

## What a purpose holds

- **Who comes here**, in a few words: "a librarian at the desk", "a member looking for something to read".
- **The job**: what they come to do, in one sentence.
- **Their reasons for coming, in order**: what they come for most, first. About three. The order is a judgement, written down; it changes when how people use the page shows it was wrong.
- **What is deliberately not here, and where it is instead**: optional, and useful when a reader would expect to find it.

```
Books
Who: a librarian at the desk.
Job: find a book and open it.
Reasons, in order:
  1. Find a book and open it.
  2. Add a new book.
  3. Export the list for the yearly count.
Not here: lending a book out (on the book's own page).
```

With that written, the open form decides itself: adding a book is the second reason, so it is one button, not a form on top of the list. [The examples](examples/neutral/README.md) show more, a modal among them.

## The rules

### The purpose is written down

1. **Every page and modal has a written purpose, kept next to it**, where anyone opening the page's code finds it. Where exactly is the project's choice: a block at the top of the page's file, or a small file in the page's own folder. What matters is that a builder meets it before building and a reviewer can hold the page against it.
2. **A purpose names who comes, the one job, and the reasons in order.** "The books page" names none of them.

### The page follows its purpose

3. **How prominent something is follows the order of the reasons it serves.** Prominence is how quickly the eye finds a thing and how few steps it takes to do it, not how much room it takes. The first reason is what the eye lands on and needs no step. The second has a visible control of its own. The third sits one step away, in a menu or behind a link. Something that serves no reason is not on the page, however cheap it was to show.
4. **All the reasons serve one job.** When they pull in two directions, finding books and changing your own password, the page is two pages. A job that needs an "and" to describe is the same sign, and so is a list that grows past about three.

The same test says when a part of a page becomes a page of its own: when it would have its own purpose, its own reasons people come. A book's loan history passes it: people come to read it, filter it, and correct it. Two signs that push towards the split: the part is a list that can grow without limit, or it has actions of its own (add, approve, remove). The page it leaves keeps a glimpse, the few things worth knowing at once (the current loan, how many there were), and a way through to the rest. On a wide screen that page is often a tab of the parent; on a phone it is a screen you open from it.

Size is not prominence. A list is large because a list needs room; a button can serve the first reason and be small, as long as it is the first thing found. Where the most prominent place is depends on the platform: on a wide screen the eye starts at the top left and looks for actions at the top right; on a phone the thumb reaches the bottom of the screen first. The rule is the same.

## Red flags

- A form left open on a page where filling it in is not the first reason.
- A page nobody can describe in one sentence.
- A page that shows everything a part of the system can do, because it can.
- A field or button that serves none of the reasons.
- A purpose written after the page, describing what is there rather than what the page is for.
- A modal with tabs, or with several sections that each do something different.

**Don't overdo it:**

- **A purpose is a few lines, not a specification.** It decides what matters most; the design does the rest.
- **The order is a judgement, not a measurement.** A guess written down beats none, and it is changed when it proves wrong.
- **A fourth reason is not forbidden.** It is a prompt to ask whether the page has a second job.
- **A modal with more than one job is a hint, not a breach.** It usually wants to be a page; sometimes it is fine.

## How it is checked

Two layers. A script checks that every page has a purpose and that the purpose has its parts: cheap, and it runs on every change. A reviewer then holds the page against its purpose: is the first reason the first thing found, does anything serve no reason, do the reasons share one job. The reviewer judges what a person sees, so it looks at a picture of the page at each size the page is used at, not at its code alone.

## How it relates

- [Data View](../../code/data-view/README.md) decides where what a page shows is put together, in one place. This principle decides what the page should show at all.
- [Group by Meaning](../group-by-meaning/README.md) decides how what is on the page is held together and named; this principle decides what is there and in what order.
- [Component Packages](../../code/component-packages/README.md) gives every component a page that says when to use it and when not; this gives the same treatment to the pages people use.

## What this lens does not decide

- What a page looks like: its layout, its components, its colours.
- Who may see or do what on it: that is [Acting on Behalf](../../code/acting-on-behalf/README.md).
- Where a page sits in the navigation, or what it is called there.
