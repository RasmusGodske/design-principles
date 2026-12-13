---
type: binding-rule
title: Lens - tooling
description: Checklist for changes to the CLI, the scripts and the workflows - tests, promises kept, no secrets reachable.
triggers:
  - cli/**
  - scripts/**
  - test/**
  - .github/**
  - package.json
---

# Lens: tooling

Rule restated: tooling is small, dependency-free where it ships, tested as a user would run it, and never widens who can reach a secret.

1. A change to `cli/` or `scripts/` comes with tests in `test/` for its main path and its failure cases (an unknown key, a stale version, an empty case); the CLI is run as a process, checking exit code and output.
2. The CLI never writes code and never overwrites or changes a repository's files; the one command that writes, `coverage init`, only adds coverage files that are missing. The package ships no dependency.
3. `package.json` keeps `bin`, and `files` includes `cli` and `skills` and not `scripts`.
4. A workflow that holds a secret runs only on `pull_request` (never `pull_request_target`) for trusted authors, checks the author's user id, and gives the model read-only tools.
5. `release.yml` keeps its name (the npm trusted publisher names it), needs `id-token: write`, publishes only when checks pass, has no token, and never commits or pushes a branch (the ruleset forbids it; the versions are in the pull request).
6. The release stays mechanical: nobody picks a version by hand.
