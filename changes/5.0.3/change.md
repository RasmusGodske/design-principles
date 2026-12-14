---
description: A lens point may carry a label (structure#DM17); coverage move changes layout; the format says what legacy means on review.
bump: patch
---

## What changed

- `lens: name#point` accepts a labelled point such as `structure#DM17` (an item written `- **DM17.** text`), besides a plain number.
- `coverage move --flat` and `coverage move --folders` print the `git mv` and `rmdir` commands that take the existing files to the other layout. The CLI still changes nothing of a repository's files; it skips a file whose target exists and says so.
- The coverage format says what `legacy:` means on a `review` rule and that the CLI does not open what it names.
- The upgrade to-do marks a rule it cannot compare (the version a file looked at has no snapshot) instead of listing it as "text changed". `whatsnew --major` is described as majors, minors and patches that touch a rule.

## Why

The second adopter's lens points are labelled (`DM17`, `AOB12`) and could not use the point form without renumbering 36 lenses; moving a repository's files to the flat layout was `git mv` by hand, file by file; and the review round of the last change asked for these wordings.

## How to migrate

Nothing.

## How to enforce

Nothing changes.
