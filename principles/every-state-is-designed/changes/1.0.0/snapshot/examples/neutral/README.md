---
type: binding-rule
title: States, neutral example
description: An invented library tool's list of books and its Lend button with their states listed, and what each state says - loading, the three kinds of empty, blocked, failed and crowded.
---

# States, neutral example

A small library tool, invented. The list is kept next to the page's purpose; the project decides where.

## The list of books

```
Books
States:
  loading         rows in the shape of the list, no "no books" yet
  nothing-yet     "No books yet. Add the first one, or import a list."  [Add a book]
  nothing-matched "No books match 'winter' and 'On loan'."  [Clear filters]
  nothing-arrived "Books from the regional catalogue arrive each night. Last delivery: none yet."  [See the connection]
  blocked-export  Export shown with "Exports are run by a head librarian."
  failed          "Could not load the books. Try again in a moment."  [Try again]
  crowded         40,000 books: pages of 50, search and filters at the top
  long-title      a title of 120 characters wraps to two lines, then is shortened; the full title opens with the book
```

## The Lend button, a shared component

```
Lend
States:
  rest, hover (with a pointer), focus, pressed
  busy            "Lending..." with the button kept the same size
  unavailable     the reason below it: "This copy is already out."
```

Because the button itself knows how to be busy and unavailable, every page that uses it gets both, with the reason, for free.

## Messages that fail

- **Blank** while loading, or "No books" before the books have arrived.
- **"No results"** for all three kinds of empty.
- **A greyed-out Export** with no word on why.
- **"Error 422: card_expired"** instead of "Could not lend the book: the member's card has expired. Renew it on the member's page and try again."
- **Every loan the member ever had** in one list, because the test member had four. Show the current loans and the last few, with a way to see all.
