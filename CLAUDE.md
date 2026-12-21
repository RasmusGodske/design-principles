# design-principles

The principles in `principles/<family>/` (code, ux, shared, operations) are the one source for many projects. Before you touch anything there, read `skills/writing-design-principles/SKILL.md`: the structure of a principle, rule keys, the change file, and the final pass that keeps every project's words out of the text.

- A change to a principle carries `principles/<family>/<principle>/changes/next/change.md`; a change to the package itself that no principle's keys show (its layout, say) carries `changes/next/change.md` at the root, with a `bump`, then you run `npm run release:apply` and commit what it writes (version folder, snapshot, the package and plugin versions): the release is part of the pull request. Never pick a version, never edit a snapshot, a released `changes/<version>/` or a version field by hand; `structure` refuses versions that are not the ones the keys require.
- Run `npm run check` before you push.
- Changes reach `main` by pull request when the rules say so; keep commits small and each with a clear message.
