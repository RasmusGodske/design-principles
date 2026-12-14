---
type: lookup-reference
title: 'watched-dependencies.pinned-exactly in Script: not written yet'
description: 'No check of this rule has been built and proven in Script yet; the idea only.'
status: not-written-yet
---

# watched-dependencies.pinned-exactly in Script

## The idea

A script over the places dependencies are named: every pipeline step reference must end in a full commit hash, every image reference must carry a digest, and each library manager must have its lock file committed and be installed from it (a locked install that fails when the lock file is out of date). Let the update bot keep the pins current, so pinning does not freeze you.

## Not written yet

No check of this shape has been built and proven in Script yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
