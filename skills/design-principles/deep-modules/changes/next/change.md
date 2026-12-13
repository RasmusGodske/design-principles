---
description: Initial keyed version: rules with stable keys and enforcement guides.
bump: major
---

## What changed

The principle now has a rules.md that lists each of its rules as one statement with a stable key, and an enforcement folder that sorts every rule into easy to check mechanically, needs review, or not worth enforcing. The principle's meaning is unchanged; its page now says "framework examples" and `examples/<stack>/` where it said "bindings".

## Why

A project can only adopt a principle mechanically when each rule has a name that never changes, a way to say whether the project follows it, and a suggestion for how to check it.

## How to migrate

Nothing changes in the text. A project adds `design-principle-coverage/<principle>/<key>.md` per rule, with `status` and `version` in the frontmatter and its sources listed in `sources.json` (the format is described in the repository's docs), saying how it follows, checks or deliberately departs from each rule.

## How to enforce

See enforcement/index.md: every rule key is sorted there, and the rules that can be checked have a folder with what they check and, for mechanical ones, a sketch per stack.
