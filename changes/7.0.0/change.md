---
description: The upgrade to-do and --strict ask only about rules whose text changed, new rules and rules a change file names in touches; sources.json entries become keyed objects with a baseline that legacy names; a lens point cites a rule key and the CLI supplies the words.
bump: major
---

## What changed

- **The upgrade to-do and `coverage --strict` ask only about rules that need a look**: a rule whose text changed, a new rule, or a rule a change file names in its new `touches: [keys]` line. The files of every other rule are counted, not listed, and never fail `--strict`. `coverage bump` prints the `sed` commands that move the `version:` of those files to the installed version (like `coverage move`, it changes nothing itself). `whatsnew` shows `touches:` under each change.
- **`sources.json` entries are small keyed objects**: `{ "files": { "<what it is>": "<path>" }, "baseline": "<path>", "note": "<prose>" }`. `files` says where the check or lens lives (several files, each under its own key, no lists); `baseline` says where its known old breaches are listed; `note` is free text. The earlier forms (a path, a list, `{ "path", "note" }`) are still read, with one warning.
- **`legacy:` names an entry of `sources.json`** (the check or lens the file names). The CLI opens the entry's baseline: it fails when the entry has no `baseline` or the file is missing, and warns when the baseline is empty, so `legacy:` can go. Free text after `legacy:` is no longer accepted.
- **A lens point cites a rule key**, and `design-principles lens <name|path>` prints the lens with each cited rule's statement under its point; a cited key that is not a rule fails.

## Why

Adopters upgrading across several versions were asked to look at dozens of rules whose text had not changed, and `--strict` could not be used. `legacy:` was a sentence nobody could check. Review documentation repeated rules that the installed version already states.

## How to migrate

1. Run `design-principles coverage bump` and the commands it prints, then `design-principles coverage` and read the rules it lists.
2. Rewrite each `sources.json` entry as `{ "files": { "<what it is>": "<path>" } }`; add a `baseline` to every entry that a `legacy:` names.
3. Change each `legacy:` to the name of that entry. Where the baseline is empty, remove `legacy:`.
4. In a review lens, replace restated rules with a point that cites the key and says only what to look at in the repository; check it with `design-principles lens <name>`.

## How to enforce

`structure` refuses a `touches:` key that is not a rule of the principle. `coverage` checks `legacy:` against `sources.json` and its baseline.
