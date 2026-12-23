---
description: The rule that every page uses a shared page layout is retired here; the new principle Shells and Page Layouts owns it and says more about it.
---

## What changed

The rule about shared page layouts is retired, and its key stays taken. The new principle Shells and Page Layouts owns it. The page, the example and the enforcement pages no longer describe page layouts themselves and link there instead. The other four rules read as before, and their keys are the same.

## Why

"Every page uses one of the shared page layouts" left open which ones count, where one reads how to use them, and what the difference is between the frame around a page and the inside of it. That is a principle of its own, and a rule stands in one place.

## How to migrate

1. Move what the coverage file of `same-thing-same-way.shared-layouts` says to the files of `shells-and-page-layouts.every-page-has-both` and `shells-and-page-layouts.picked-from-the-list`, then delete it. A check that covered it covers the page layout half of both; the shell half is new.
2. Change every mention of the retired key in checks, review checklists and docs (`design-principles refs` finds them).
3. Read Shells and Page Layouts, which asks more than the retired rule did.

## How to enforce

`same-thing-same-way.shared-layouts` is no longer checked under this name. Nothing changes for the other four rules. `same-thing-same-way.new-says-why` still covers a new page layout; that it was decided first is `shells-and-page-layouts.new-is-decided-first`.
