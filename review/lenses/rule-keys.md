---
type: binding-rule
title: Lens - rule keys
description: Checklist for changes to a principle's rules and enforcement - clear statements, stable keys, enforcement sorted.
triggers:
  - skills/design-principles/*/rules.md
  - skills/design-principles/*/enforcement/**
---

# Lens: rule keys

Rule restated: every rule is one clear statement with a stable key; a key never changes and is never reused; prose never uses keys (the writing guide, "Rules and their keys").

1. Each new or changed rule is one statement, one sentence, that a reviewer can answer yes or no to; no "and" joining two rules.
2. Each new key is `<principle>.<short-name>`, lowercase words and hyphens, prefixed with the principle's name, saying what the rule is about (not where it came from).
3. No existing key was renamed or reused for another meaning; a rule that was dropped moved to `## Retired` with the reason.
4. Every live rule is sorted once in `enforcement/index.md` under one of: easy to check mechanically, needs review, not worth enforcing.
5. Every rule sorted as mechanical or review has `enforcement/<key>/README.md` saying what it checks and why.
6. A stack file under `enforcement/<key>/` is an honest sketch of the shape of a check with real tools, never an implementation presented as one, and claims nothing a tool cannot do.
