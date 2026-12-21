---
description: Every rule says when it applies: only where the project has a frontend built from component packages.
bump: patch
---

## What changed

Each rule now carries an `Applies when:` line: the project has a frontend built from component packages. No rule, key or statement changes.

## Why

A project with no such frontend (a backend only, or a frontend that is not built from packages) had to work out for itself that none of these rules concern it, and wrote the same reason 24 times. The line says it once, in the rule.

## How to migrate

Nothing for a project that has such a frontend. A project that has none marks these rules `not-applicable`, with the reason "no frontend built from component packages", as before; the line only makes the reason expected.

## How to enforce

Nothing changes. `design-principles show <key>` prints the line.
