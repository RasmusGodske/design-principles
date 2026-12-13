---
type: binding-rule
title: Lens - agnostic text
description: Checklist for whether a change to principle text keeps the core free of any project and any tech stack, and understandable to a stranger.
triggers:
  - skills/design-principles/**
---

# Lens: agnostic text

Rule restated: the principle text names no project and no stack; framework code lives only in `examples/<framework>/` and `enforcement/` (the writing guide, "The three parts of a principle" and "The final pass").

Read each changed line of the principle's own pages (not `examples/<framework>/`, not `enforcement/`).

1. No word, name, path, product or domain term, person, company, internal date or decision that looks like it came from one particular codebase rather than being a plain invented example.
2. No framework, language or tool name appears outside `examples/<framework>/` and `enforcement/`.
3. Every example would be understood by someone who has seen none of the project the change came from (nothing relies on knowledge outside the text).
4. Examples use invented, ordinary things (cars, invoices, orders), not a real system's concepts.
5. The change file's description and migration steps name no project either.
6. A rule key does not appear in the prose.
