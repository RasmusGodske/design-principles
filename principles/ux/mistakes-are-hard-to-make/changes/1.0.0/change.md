---
description: A new principle, Mistakes Are Hard to Make - fields show what is expected, offer choices, check before sending and forgive the obvious, and the effort to confirm grows with the damage.
---

## What changed

A new principle, Mistakes Are Hard to Make, with five rules: every free-text field shows what a valid value looks like; a field with a fixed set of answers offers them to choose from; a value's format is checked on the screen before it is sent, with the same rules as the server; a field accepts the obvious variations of a valid value; and the effort to confirm an action grows with how much it destroys and whether it can be undone, as a ladder from no question to proving it is you, enforced by the server as well. Sensible defaults, keeping what was typed when saving fails, and keeping destructive buttons apart are in the text. It links the guidance it restates (error prevention, slips and mistakes, placeholders). A neutral example shows fields and the ladder.

## Why

Builders leave fields empty with only a label, take free text where a choice would do, report a format error only after the server answers, reject a value for an extra space, and put the same "Are you sure?" in front of everything, which people learn to click through.

## How to migrate

1. Add a coverage file for each of the five rules (`design-principles coverage init`); a project with no pages, screens, modals or components marks them not applicable.
2. Make the shared text field require a hint or a placeholder, and keep format rules in one place that both the server and the screen use.
3. List the actions that remove or change data for good, give each its rung, and enforce it on the server as well.

## How to enforce

One rule can be checked mechanically (every text field has a hint or placeholder); four need review. The enforcement pages give the idea; none is built yet.
