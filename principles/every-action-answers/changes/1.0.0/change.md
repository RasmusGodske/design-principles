---
description: A new principle, Every Action Answers - while an action runs it shows it is running, and when it ends the person sees what happened, where they did it.
---

## What changed

A new principle, Every Action Answers, with two rules: an action that is not instant shows that it is running, where it was started, until it ends (and cannot be started twice by accident); and when an action ends, the person sees what happened, where they did it, at best the result itself, otherwise a short message, a failure included. What the answer looks like is left to the project. It links the established guidance it restates (visibility of system status, response-time limits, progress indicators). A neutral example shows four actions answering, and answers that fail.

## Why

Builders wire an action to the server and stop there: a button that looks the same while it waits and gets pressed twice, a removed row that stays until a reload, a save that succeeds in silence. Each passes every code check.

## How to migrate

1. Add a coverage file for each of the two rules (`design-principles coverage init`); a project with no pages, screens, modals or components marks them not applicable.
2. Make the shared button and form show a busy state and refuse a second press while waiting, and use them for every action that waits on the server.
3. Have the review do each new or changed action on a slowed connection and with a forced failure.

## How to enforce

One rule can be checked mechanically (controls that wait use the shared busy state); one needs review. The enforcement pages give the idea; none is built yet.
