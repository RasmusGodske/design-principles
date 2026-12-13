---
description: One rule that said two things is split; a new rule key.
---

## What changed

`url-paths-are-a-tree.named-routes-no-written-paths` now only says the interface refers to routes by name; the claim that every route has a name is the new rule `url-paths-are-a-tree.every-route-named`. `url-paths-are-a-tree.plural-rest-resources` is reworded to one claim.

## Why

Whether every route has a name and whether the interface still writes paths out are two checks.

## How to migrate

Add `design-principle-coverage/<principle>/<key>.md` (see the repository's docs) for `url-paths-are-a-tree.every-route-named`.

## How to enforce

A script lists the registered routes and fails on one without a name.
