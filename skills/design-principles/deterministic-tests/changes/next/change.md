---
description: 'Initial keyed version: rules with stable keys and enforcement guides.'
bump: major
---

## What changed

The principle gains `rules.md` (11 rules, each with a stable key) and an `enforcement/` folder sorting every rule into easy to check mechanically, needs review, or not worth enforcing, with a sketch per stack where a check is mechanical.

## Why

So a project can adopt the principle rule by rule: state for each key how it is met and how it is checked, and see exactly which keys a later version adds or retires.

## How to migrate

Nothing changes in the text of the principle. A project adds `design-principle-coverage/<principle>/<key>.md` per rule, with `status` and `version` in the frontmatter, and lists what they point at in `sources.json` (the format is described in the repository's docs).

## How to enforce

Start from `enforcement/index.md`: the rules under "Easy to check mechanically" each have a suggested check per stack, and the ones under "Needs review" carry the question a reviewer asks.
