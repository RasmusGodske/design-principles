---
type: binding-rule
title: Same thing, same way, neutral example
description: An invented library tool with three shared layouts, its shared components, one action name per act and one place for page actions, and a new component that says why.
---

# Same thing, same way, neutral example

A small library tool, invented.

## Layouts

- **List**: title and a line of what it is at the top left, the page's actions at the top right, filters, the shared table, the shared empty state. Books, members and loans all use it.
- **One thing**: name, a short line and a badge at the top left, actions at the top right, its parts below. A book and a member use it.
- **Form**: a title, the fields in one column, the main action at the end. Adding a book and editing a member use it.

On a phone the same three layouts put the page's actions in a bar at the bottom.

## One name per act

"Delete" for removing for good, "Archive" for putting away (it can come back), "Return" for a loan. Never "Remove" on one page and "Delete" on another for the same act.

## A new component that says why

```
Shelf map
Closest existing: the table.
Why not enough: a librarian finds a shelf by where it stands in the room, not by its row in a list.
```

## What fails

- The members list built with its own list and its own buttons, while the shared table exists.
- A new "Big button" that is the shared button with more padding.
- The loans page with its actions at the bottom, when every other page has them at the top right.
