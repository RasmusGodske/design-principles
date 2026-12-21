---
description: The principles are split into families (code, ux, shared, operations) under principles/<family>/, and a repository adopts the families that apply to it; one that says nothing adopts what it covered before.
bump: minor
---

## What changed

- **One folder per family.** Every principle moved from `principles/<principle>/` to `principles/<family>/<principle>/`: `code`, `ux` and `shared` hold the principles that were there, and `operations` exists with an index and no principle yet. `principles/README.md` is the map of the families and how to pick one for a new principle; each family has its own index with its table, "which lens, when" and "how they relate".
- **Adoption by family.** A repository names the families it adopts in `design-principle-coverage/sources.json` (`"families": ["code", "shared"]`). `shared` is always adopted. `coverage init`, `coverage`, `--strict`, the upgrade to-do, `--review` and `whatsnew` cover the adopted families only; `coverage init --families code,shared` writes the line into a `sources.json` it creates. Files of a family that is not adopted are left alone, with one warning.
- **A repository that says nothing adopts `code`, `ux` and `shared`**, which is every principle that existed before the split.
- **Rule keys, and the coverage files named after them, do not change.** Fourteen principles carry a patch release for the links between them that crossed a family.
- `design-principles show` names the family of a principle (`principle: beta 1.0.0 (ux)`); `list` is unchanged.
- The structure checks refuse a principle outside a family, a family without an index and one name in two families; the release and review scripts follow the new folders; the writing guide says how to pick a family.

## Why

The principles grew past one kind. Code, the screens a person uses, and the repository around both are asked of different projects: a deployment repository has no use for the rules on modules, and a project with no screens none for the rules on pages. Folders by family let a repository follow what applies to it and be asked nothing else.

## How to migrate

Nothing for a repository that follows the code, ux and shared principles: it adopts them all without saying so, and its coverage files keep their names. A repository that wants fewer adds `"families": [...]` to its `sources.json`, deletes the coverage files of the principles it drops (the check lists them) and runs `design-principles coverage`. A script or a link that reads `principles/<principle>/` inside the installed package now reads `principles/<family>/<principle>/`.

## How to enforce

`design-principles check` (and `npm run check`) refuses a principle outside a family folder. `design-principles coverage` checks `families` in `sources.json`.
