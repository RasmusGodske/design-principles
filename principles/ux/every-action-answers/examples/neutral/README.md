---
type: binding-rule
title: Answers, neutral example
description: Invented actions in a library tool and how each answers while it runs and when it ends - lending a copy, removing a book, a long export, and a failure.
---

# Answers, neutral example

A small library tool, invented.

## Lending a copy

```
[ Lend ]  ->  [ Lending... ]  ->  Copy 2  out to Ada Berg, due 3 March
```

The button shows it is busy and cannot be pressed again. The answer is the result itself: the copy's row changes. No message is needed.

## Removing a book from the list

The row leaves the list, and a short message says "The Long Winter was removed." If the server refuses, the row comes back and the message says why.

## A long export

```
"Export started. It will be under Exports when it is ready."
Exports:  Books, all branches   38%
```

The work goes on in the background. The answer says it started and where the result will appear; the Exports page shows how far it has come.

## A failure

The Lend button returns to its normal state, and under it: "Could not lend the copy: the member's card has expired. Renew it on the member's page and try again." Not a message at the top of the page, and not a code.

## Answers that fail

- **Save looks the same for two seconds**, so it is pressed twice and the book exists twice.
- **The removed member's row stays** until the page is reloaded.
- **"Success"**, with no word on what succeeded.
- **"Book saved" again** when the librarian goes back to the page.
