---
description: A new principle, Group by Meaning - what belongs together on a page is seen as one group, every section has a plain name, and groups nest no more than two deep.
---

## What changed

A new principle, Group by Meaning, with three rules: things on a page that belong together are seen as one group at a glance, through space, a shared container or a heading; every section has a plain name that says what is in it; and groups nest no more than two levels deep. It holds on a wide screen and on a phone alike, and names the established findings it restates (proximity, common region, information scent) with links to read further. A neutral example shows a page grouped for both, and groupings that fail.

## Why

A page with every value right can still make the reader hunt: fields in the order the data has them, sections named "General" or "Details and settings", cards inside cards. Each passes every code check. Page Purpose decides what is on a page and in what order; this decides how what is there is held together.

## How to migrate

1. Add a coverage file for each of the three rules (`design-principles coverage init`); a project with no pages, screens or modals marks them not applicable.
2. Have the review look at a picture of each new or changed page for its groups and their names.
3. Optionally, add a check that containers nest no more than two deep, with today's deeper pages on a list that only shrinks.

## How to enforce

One rule can be checked mechanically (how deep containers nest); two need review, and the review must see the page, not only its code. The enforcement pages give the idea; none is built yet.
