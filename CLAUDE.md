# design-principles

The principles in `skills/design-principles/` are the one source for many projects. Before you touch anything there, read `skills/writing-design-principles/SKILL.md`: the structure of a principle, rule keys, the change file, and the final pass that keeps every project's words out of the text.

- A change to a principle carries `changes/next/change.md`. Never pick a version, never edit a snapshot, a released `changes/<version>/` or a version field: CI does.
- Run `npm run check` before you push.
- Changes reach `main` by pull request when the rules say so; keep commits small and each with a clear message.
