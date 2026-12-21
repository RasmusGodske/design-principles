---
type: binding-rule
title: Page purposes, neutral example
description: Invented purposes for a library tool - a list page, a book's own page and a modal - where each one is kept, and how the list page's purpose decides what goes where.
---

# Page purposes, neutral example

A small library tool. The examples are invented; where the purpose is kept is the project's choice, and two ways are shown.

## A list page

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

What it decides:

- **Reason 1 owns the page**: the list with its search and filters is what the eye lands on, and a row opens the book.
- **Reason 2 is one visible button**, "New book", which opens a page or a small modal of its own. Not a form left open above the list.
- **Reason 3 is one step away**, in a menu beside that button.
- **Nothing else**: no count of books lent this month, however easy it was to show. Nobody comes here to decide anything from it.

## A book's own page

```
Book
Who: a librarian who opened one book.
Job: see where this book is and act on it.
Reasons, in order:
  1. See whether it is in, and if not, who has it and until when.
  2. Lend it out, or take it back.
  3. Correct its details.
Not here: the member's own history (on the member's page).
```

## A modal

```
Remove book
Who: a librarian on a book's page.
Job: remove this one book, knowing what goes with it.
Reasons, in order:
  1. Remove it, or back out.
```

A modal that needed a second job here, say also editing the book's details, would want to be a page.

## A purpose that fails

```
Account
Who: anyone signed in.
Job: manage the account.
Reasons, in order:
  1. Change the password.
  2. Set up a second factor.
  3. See and end sessions.
  4. Change the name and email.
  5. Reset the password.
```

"Manage the account" is not a job anyone comes to do, and five reasons for different moments are two or three pages: the person's own details, and how they sign in and stay signed in. Written before the page was built, this purpose would have said so.

## Where it is kept

At the top of the page's file:

```
/* Purpose
   Who: a librarian at the desk.
   Job: find a book and open it.
   Reasons, in order: 1. find a book and open it  2. add a new book  3. export the list
*/
page Books { ... }
```

Or as a file in the page's own folder:

```
pages/books/
  purpose.md      the purpose, as above
  books           the page
```
