---
type: binding-rule
title: Decide once, neutral example
description: An invented library tool with its list of UX decisions - five questions many projects meet, one written out in full, how two pages point to them, an answer that changes, and a case that did not fit.
---

# Decide once, neutral example

A small library tool, invented. Librarians use it at a desk and on a phone, so its kinds of screen are `wide` and `phone`.

The answers are this library's. Another project can ask the same questions and answer all of them differently.

## One question, written out

```
form-placement
We decide:       where a form opens.
Covers:          forms for adding or changing something.
Doesn't cover:   search fields and filters, which stay on the page.

  .small         up to three fields
     wide        a dialog, opened by a button
     phone       a sheet that comes up from the bottom, in full width

  .large         more than three fields
     wide        a page of its own, opened by a button
     phone       a page of its own

Why:             a few fields are quicker without leaving the page. More of them need
                 room, and an address you can come back to.
```

The limit is written in one place. With one question for small forms and another for large ones, somebody would change one of them to five, and a form with four fields would fit both.

"Why" is not something the principle asks for. It helps whoever wants to change the answer later: does the reason still hold?

## Five questions many projects meet

A place to begin, not a list anybody must have.

| Question | We decide | Situations | This library answers |
|---|---|---|---|
| `collection-display` | how several things of the same kind are shown | `.can-grow`: there can be more than ten one day | wide: a table with a column per fact, search and pages. Phone: a row per thing with its name and the most important fact, search on top |
| | | `.stays-small`: never more than ten | one card with a row for each |
| `form-placement` | where a form opens | `.small`, `.large` | as above |
| `action-confirmation` | how we ask before an action | `.can-be-undone` | we don't ask; we offer the way back |
| | | `.only-itself`: can't be undone, and nothing else depends on it | one question that says what will happen |
| | | `.reaches-further`: can't be undone, and other things or people are affected | the question lists what goes with it, and the person types the name |
| `action-feedback` | how we tell somebody how it went | `.stays`: it worked, and they are still on the page | right where they did it |
| | | `.moves-on`: it worked, and they land on another page | one message at the top of that page |
| | | `.failed`: it didn't work | at the field or button that caused it, with what they typed still there |
| `unavailable-display` | how we show what a person can't use | `.never`: it is never for them | it is left out |
| | | `.not-now`: it could be, but not at the moment | greyed, with the reason beside it |

Where one answer is given, it is the same on both screens. On the library's own list it is still written for each.

## Two pages that point to them

```
Copies of a book
Who: a librarian at the desk.
Job: keep the copies of one book in order.
UX decisions: collection-display.can-grow, form-placement.small, action-confirmation.only-itself
```

```
Opening hours
Who: the head librarian.
Job: say when the library is open.
UX decisions: collection-display.stays-small, action-feedback.stays
```

There are three copies today. There can be forty, so the page says `can-grow`. There are seven days in a week, and there always will be.

## When an answer changes

The library moves the limit for small forms from three fields to five. Somebody looks for `form-placement.large` and finds eleven pages. Four of them have a form with four or five fields. Two are changed the same day, and two go on the list of pages that follow later.

## When nothing fits

Somebody builds a page for moving a hundred books to another shelf. It takes a few minutes, and none of the situations of `action-feedback` fits: it has not worked yet, and it has not failed.

```
Question:   action-feedback
Missing:    an action that goes on after the person has left the page.
Proposed:   .runs-on, a line in the header with how far it is, on every page until it is done.
```

It is decided and put on the list. Then the page is built, and the next long job has its answer.

## What fails

- A page that opens a form with two fields on a page of its own, "because it looked empty in a dialog".
- `small-forms-in-dialogs` as a key.
- `form-placement.up-to-three-fields` as a key.
- A new situation without an answer for the phone.
- A page with a list of members that points to `collection-display.stays-small`, because there are eight members today.
