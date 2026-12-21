---
type: concept-explainer
title: Every Action Answers
description: Why everything a person starts on a screen answers them - while it runs it shows it is running, and when it ends it shows what happened, where they did it - so nobody wonders whether a click worked. Open before building, changing or reviewing anything a person can click, send, switch or drag.
---

# Every Action Answers

> **Nobody should have to wonder whether it worked. While an action runs, the screen shows it is running; when it ends, the screen shows what happened, right where the person did it.**

Start with a story. A librarian clicks Save on a new book. For two seconds nothing on the screen changes, so they click again. Now there are two copies of the same book. On the next page they remove a member; the row stays where it was until they reload, so they remove it again and get an error about a member that no longer exists.

Both actions worked, or nearly. Neither answered. The person was left to guess, and guessed wrong.

## What an action is here

Anything a person starts: a button pressed, a form sent, a switch flipped, a row dragged, a sync started by hand. Moving to another page is not an action in this sense; what the page shows while it loads is a state (see [Every State Is Designed](../every-state-is-designed/README.md)).

## The rules

1. **An action that is not instant shows that it is running, where it was started, until it ends.** Up to about a tenth of a second the result itself is answer enough. Beyond that, the control that started it shows it is busy, and it cannot be started twice by accident. Work that takes more than a few seconds says how far it has come where it can. Work that goes on in the background says that it started and where its result will appear, so the person can leave and come back.
2. **When an action ends, the person sees what happened, where they did it.** The best answer is the result itself: the new row appears, the value changes, the removed item is gone. When the result is not in view, a short message says what was done to what ("The Long Winter was lent to Ada Berg"). A failure answers too, in the same place, worded as [Every State Is Designed](../every-state-is-designed/README.md) asks of every error. An answer shows once: going back, or reloading, never shows it again. A change shown before the server agreed is undone visibly if the server refuses it.

What the answer looks like, a changed row, a short message, a mark beside the field, is the project's choice. That there is one is not.

## Red flags

- A button that looks the same while its request is running.
- Two records made by two quick clicks.
- A row that stays until the page is reloaded after it was removed.
- An action that succeeds in silence, or a message that says only "Success".
- A failure shown at the top of a long page, far from the button that was pressed.
- A message that appears again after going back to the page.

**Don't overdo it:**

- **Instant actions need no spinner**; a flicker of one is worse than none.
- **No message when the result is in plain view.** The changed row is the answer.
- **One answer per action.** Not a spinner, a message and a dialog for the same save.

## How it is checked

A script can find controls whose action waits on the server and check that they use the shared busy state, so a new button cannot forget it. A reviewer then does each action on a slowed connection and once more with a forced failure, and asks: could I tell it was running, could I press it twice, could I see what happened, and where?

## How it relates

- [Every State Is Designed](../every-state-is-designed/README.md) gives a shared component its busy and unavailable states, and decides how an error is worded; this principle says when they are used.
- [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md) makes sure a failure reaches whoever runs the system; this principle makes sure it reaches the person who pressed the button.

## What this lens does not decide

- Whether an action should ask before it runs, or be undoable: preventing mistakes is its own question.
- What the answer looks like: the spinner, the message, where on the screen a message sits.
- How fast an action must be.

## Where this comes from

- The first of the ten usability heuristics, visibility of system status: the design keeps users informed about what is going on, with appropriate feedback within a reasonable time: [10 usability heuristics for user interface design](https://www.nngroup.com/articles/ten-usability-heuristics/).
- About 0.1 second feels instant and needs no feedback beyond the result; about 1 second keeps the flow of thought; about 10 seconds holds attention: [Response times: the 3 important limits](https://www.nngroup.com/articles/response-times-3-important-limits/).
- [Progress indicators make a slow system less insufferable](https://www.nngroup.com/articles/progress-indicators/).
