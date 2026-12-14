---
description: The upgrade to-do says which rules changed their text; whatsnew puts majors first, names the rules each change touches and has --major.
bump: patch
---

## What changed

- `whatsnew` lists majors first, then minors, then patches. Each line says how many rules a change added, whose text it changed, or retired (from the version snapshots), or "no rule text changed". `--major` leaves out the patches that touch no rule. The path of each change file is shown only with `--paths`.
- The coverage to-do lists the rules whose text changed (or are new) since the file's version, one by one, and counts the rest per principle (`coverage --all` lists them).
- The spaced status spelling is warned about once for all files, not once per file.

## Why

The first real upgrades (two repositories, 1.6.x to 5.0.1) found the changes that mattered buried among about forty patches, and a to-do of 349 rules that did not say which ones a change touched, so bumping every file was the only practical step.

## How to migrate

Nothing. `--strict` still fails on any file older than the installed version, exactly as before.

## How to enforce

Nothing changes.
