---
type: lookup-reference
title: 'data-minimization.no-committed-secrets in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# data-minimization.no-committed-secrets in Laravel

## The idea

Not framework-specific: run a scanner in CI and as a local hook.

Commit a `.gitleaks.toml` with an allowlist for the fake tokens used in tests, each with a comment saying why. Pin the version in a real pipeline.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
