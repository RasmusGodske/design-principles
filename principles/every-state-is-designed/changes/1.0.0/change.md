---
description: A new principle, Every State Is Designed - every page and shared component lists its states, and empty, blocked, failed and crowded states each tell the reader what is going on and what to do next.
---

## What changed

A new principle, Every State Is Designed, with five rules: every page and shared component lists the states it can be in, each reachable on its own for review; an empty view says why it is empty (nothing yet, nothing matched, nothing arrived), with the next step; anything a person would expect to use but cannot says why; an error says in the reader's words what did not happen, with the next step; and a page or component keeps working with long values and many items. It links the established guidance it restates (visibility of system status, error-message guidelines, empty states, disabled controls). A neutral example lists the states of a page and of a shared button.

## Why

Builders design the screen with a few tidy rows and nothing else: a blank area while loading, one "No results" for every kind of empty, controls greyed out with no reason, raw error codes, and lists with no limit that become unusable on real data. Each passes every code check.

## How to migrate

1. Add a coverage file for each of the five rules (`design-principles coverage init`); a project with no pages, screens, modals or components marks them not applicable.
2. Choose where each page's and component's list of states lives (beside the page's purpose, on the component's page), and give each state a story or fixture.
3. Start with the shared components: a button, a table and an empty view that handle their states well fix most pages at once.
4. Have the review look at each listed state as a picture.

## How to enforce

One rule can be checked mechanically (the list exists, and each state can be shown); four need review, on pictures of each state. The enforcement pages give the idea; none is built yet.
