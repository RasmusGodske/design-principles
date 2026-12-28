---
type: lookup-reference
title: anything-can-be-rebuilt.nothing-needed-lives-there
description: The question a reviewer asks about the rule anything-can-be-rebuilt.nothing-needed-lives-there, and why it exists.
---

# anything-can-be-rebuilt.nothing-needed-lives-there

Nothing that a rebuild needs lives on what is rebuilt.

## What it checks

For the repository, the store of secrets, the copies of the data and the list of what is needed from the outside: if everything on the platform were down, could somebody sign in there and open it? Also the second step: what does that sign-in itself need?

## Why

Each piece is put on the platform for a good reason, one at a time. Together they close a circle, and nobody sees it until the platform is gone.
