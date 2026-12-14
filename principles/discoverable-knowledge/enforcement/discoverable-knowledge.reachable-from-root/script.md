---
type: lookup-reference
title: 'discoverable-knowledge.reachable-from-root in Script: not written yet'
description: 'No check of this rule has been built and proven in Script yet; the idea only.'
status: not-written-yet
---

# discoverable-knowledge.reachable-from-root in Script

## The idea

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

`governedFiles()` is the markdown set minus the excluded self-discovering areas (working documents, generated output, vendored trees, tool configuration).

## Not written yet

No check of this shape has been built and proven in Script yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
