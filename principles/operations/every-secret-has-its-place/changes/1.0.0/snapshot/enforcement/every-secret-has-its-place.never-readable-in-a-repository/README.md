---
type: lookup-reference
title: every-secret-has-its-place.never-readable-in-a-repository
description: What a mechanical check of the rule every-secret-has-its-place.never-readable-in-a-repository looks at, and why it exists.
---

# every-secret-has-its-place.never-readable-in-a-repository

No secret lies readable in a repository.

## What it checks

Everything that the repository leads to is worked out, as it would be applied. No secret in it has a value that can be read. A name that points to the store passes, and so does a scrambled value.

## Why

A repository is copied to every laptop and every build, and it never forgets. A secret that was readable there for an hour has to be replaced.

## A breach, and the known exceptions

A readable value, also one that is only encoded so that it looks scrambled. A made-up value for a test passes when its file is outside what is applied anywhere.

## The baseline

Secrets that lie there today are replaced, not only moved: they are still in the history.

## Proving the check works

Add a secret with a value, one with only its name, and one that is scrambled. The first must fail and the other two pass. Then scramble one the wrong way, so that the value is still readable: it must fail.
