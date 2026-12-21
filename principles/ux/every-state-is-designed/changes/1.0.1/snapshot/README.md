---
type: concept-explainer
title: Every State Is Designed
description: Why every page and every shared component lists the states it can be in - loading, empty, blocked, failed, crowded, as well as the tidy one - and why each of them tells the reader what is going on and what to do next. Open before building, changing or reviewing any page, screen, modal or shared component.
---

# Every State Is Designed

> **A page is not only the screen with three tidy rows. It is also the page while it loads, with nothing in it, with something the reader may not do, after something failed, and with far more than anyone tested with. Every one of those is designed on purpose, and every one tells the reader what is going on and what to do next.**

Start with a story. A builder makes the page that lists a person's sign-in sessions. It tests it with two sessions, and it looks fine. Then it meets a person who has signed in from three browsers every day for a year: the page is a list of several hundred rows nobody can use. The same afternoon a new person opens it with no sessions at all and sees a blank white area, and cannot tell whether it is empty or still loading.

Next door, the security settings show every way to sign in. The ones the system is not set up for are greyed out, with no word on why. The reader clicks, nothing happens, and they give up.

Each of those screens works for the one case the builder looked at. The other states were never designed; they happened. This is often called designing for the unhappy path.

## What a state is here

A state is one way a page or a component can look and behave, given what is true at that moment. For a page: loading; empty; blocked, as a whole or in part; failed; holding a few things; holding a great many, or very long values. For a shared component such as a button: at rest, hovered (where there is a pointer), focused, pressed, busy, and not available. For a table: loading, empty, failed, a few rows, very many rows.

## The rules

1. **Every page and every shared component lists the states it can be in, each one reachable on its own for review.** The list sits next to the page's purpose (see [Page Purpose](../page-purpose/README.md)) or the component's own page. Reachable means a reviewer can see each state without staging it by hand: a story, a fixture, a page in a gallery. A loading state shows that something is coming, in the shape of what is coming where it can; it is never a blank area and never a "nothing here" that is not yet true. Most of the work happens once, in the shared components: a button that already knows how to be busy and unavailable gives every page those states for free.
2. **An empty view says why it is empty, with the next step from there.** The same blank space means different things, and each asks for a different sentence:
   - *Nothing yet*: none has ever been made. Say what goes here and offer the action that makes the first one.
   - *Nothing matched*: things exist, and a search or filter left none. Say which, and offer to clear it.
   - *Nothing arrived*: things come from somewhere else that has not delivered. Say where they come from, when to expect them, and where to look if they do not come.
3. **Anything a person would expect to use but cannot says why.** "Only an owner can remove a member." "Set up an email provider first." Where something would unlock it, it says what. Something a person will never be able to use, because it is not for them, is left off instead. What is never allowed is the control that is greyed out and silent. On a touch screen there is no hover, so the reason is written where it can be read, not only in a tooltip.
4. **An error tells the reader, in their words, what did not happen, with the next step from there.** "Could not lend the book: the member's card has expired. Renew it on the member's page and try again." No code, no internal name, no text the system or another service produced. A refusal the builder expected says why; a failure nobody expected says only that it failed, and the cause goes to whoever runs the system (see [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md)).
5. **A page or component keeps working with long values and with many items.** Long text wraps, or is shortened on purpose with the full value reachable. A list that can grow has a plan before it grows: pages, search or filters, groups, or the newest few with a way to see all. Never an endless raw list, and never a layout that breaks because a name was long.

## Red flags

- A page only ever seen with sample data of three short rows.
- A blank area while data loads, or "No results" shown before the results have arrived.
- "No results" for every kind of empty.
- A greyed-out button or field with no reason anywhere on the screen.
- An error message that shows a code, a class name, or text another service sent back.
- A list with no limit, no search and no pages, because the test data had five items.
- A shared component with a busy or unavailable state nobody ever drew.

**Don't overdo it:**

- **List the states that can happen.** A page that cannot fail to load (it shows only what came with it) does not need a loading state.
- **One sentence is usually enough.** An empty or blocked state explains itself in a line, not a tutorial.
- **Hiding is fine for what is never for this person.** Explaining is for what they would expect to use or could unlock.

## How it is checked

A script checks that every page and shared component has its list of states and a way to show each one. A reviewer then looks at each listed state as a picture, not at the code: does the empty view say which kind of empty it is and what to do; does every unavailable control say why; does every error say what did not happen and what to do next; does the page hold with a thousand items and a very long name? The question that turns "did you think of it" into a check is: show me this page empty, loading, blocked, failed and crowded.

## How it relates

- [Page Purpose](../page-purpose/README.md) says what the page is for; the states are that same page when the data or the person's rights are not the tidy case. The list of states sits beside the purpose.
- [Component Packages](../../code/component-packages/README.md) gives every component a page of its own; that page is where a component shows its states.
- [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md) makes sure a failure reaches whoever runs the system; this principle decides what the person in front of the screen sees when it happens.

## What this lens does not decide

- What the states look like: the spinner, the illustration, the colours.
- The words of each message beyond what they must say.
- What a person may do: who may see or do what is decided elsewhere; this decides only that a refusal is explained.

## Where this comes from

These rules restate established usability guidance:

- The first of the ten usability heuristics is visibility of system status: the design keeps users informed about what is going on, with appropriate feedback within a reasonable time. The ninth asks error messages to use plain language, say precisely what the problem is, and suggest a solution: [10 usability heuristics for user interface design](https://www.nngroup.com/articles/ten-usability-heuristics/).
- [Error-message guidelines](https://www.nngroup.com/articles/error-message-guidelines/).
- Totally empty states make people wonder whether the system is working, and empty states can communicate status, teach the system, and offer a direct path to the next task: [Designing empty states in complex applications](https://www.nngroup.com/articles/empty-state-interface-design/).
- Disabled controls confuse people when they look clickable but give no response; use them sparingly and say why they are disabled: [Why disabled buttons hurt UX](https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/).
