---
type: binding-rule
title: Mistakes, neutral example
description: Invented fields and actions in a library tool - a card number with a hint that forgives spaces, a branch picker, a checked due date, and the four rungs of confirmation.
---

# Mistakes, neutral example

A small library tool, invented.

## Fields

```
Member card number
[ 4521 0093          ]
The 8 digits on the back of the card.
```

- **Shows what is expected**: the hint stays under the field while typing.
- **Forgiving**: "45210093", "4521 0093" and "L-45210093" are all the same card.
- **Checked before sending**: seven digits says "A card number has 8 digits" when the field is left, using the same rule as the server.

```
Branch      [ North branch      v ]     (the branch the librarian works at is chosen already)
Due date    [ 3 March           ]       "tomorrow" and "3/3" are accepted
```

## The ladder

- **Return a book**: no question. A message says it was returned, with a way to undo.
- **Remove one copy of a book**: one confirmation: "Remove copy 2 of The Long Winter? Its loan history stays."
- **Delete a member and their 12 years of loans**: type the member's name to confirm.
- **Change who can sign in to the library tool**: sign in again to confirm.

## What fails

- "Organisation" with an empty field and no hint, and an error from the server for a pasted web address.
- The same "Are you sure?" for removing a copy and deleting a member.
- A form that empties itself when saving fails.
