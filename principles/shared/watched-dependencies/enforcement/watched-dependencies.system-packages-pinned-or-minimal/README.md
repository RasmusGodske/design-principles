---
type: lookup-reference
title: watched-dependencies.system-packages-pinned-or-minimal
description: The question a reviewer asks about the rule watched-dependencies.system-packages-pinned-or-minimal, and why it exists.
---

# watched-dependencies.system-packages-pinned-or-minimal

System packages added on top of a base image are pinned or kept to the few the image cannot do without.

## What it checks

Open each image definition: is every package installed on top of the base image pinned, or one the image cannot do without?

## Why

Each extra system package is code that runs with the image's rights and is not covered by the library lock file.
