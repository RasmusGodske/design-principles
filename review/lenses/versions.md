---
type: binding-rule
title: Lens - versions
description: Checklist for the change file and the version rules - a change file with its sections, the right proposed bump, no hand-edited versions or snapshots.
triggers:
  - skills/design-principles/**
  - package.json
  - .claude-plugin/**
---

# Lens: versions

Rule restated: versions are mechanical; a change to a principle carries `changes/next/change.md`; the author never picks a number (the writing guide, "Changing a principle").

1. A principle changed outside `changes/` has `changes/next/change.md`.
2. The change file has a one-line `description` and the four sections: what changed, why, how to migrate, how to enforce, each saying something.
3. For a change to the text alone, `bump` is `patch` or `major` and is right: patch is wording, a clearer example, a fix that changes nothing a project must do; major is a text that now asks something different of the code though no key changed. When in doubt, major.
4. When keys changed, the change file does not understate it (a new key is minor, a removed or renamed key is major; CI decides, but the description must say so).
5. A pull request that changes a principle carries the release it makes (`npm run release:apply`: the version folder, snapshot, package, plugin and `principles.json`); no released `changes/<version>/` folder, no snapshot, and no `version` field in `package.json` or the plugin was edited by hand.
6. How to migrate is a usable list of steps for a project that follows the older version.
