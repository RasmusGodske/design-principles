---
type: lookup-reference
title: 'shells-and-page-layouts.every-page-has-both in Vue: not written yet'
description: 'No check of this rule has been built and proven in Vue yet; the idea only.'
status: not-written-yet
---

# shells-and-page-layouts.every-page-has-both in Vue

## The idea

A script finds the page files and parses each one with Vue's own compiler, since a text search is fooled by comments and by names in strings. In the connected page it looks for the shell named in the page's options, through the one helper the project uses for it. In the pure page it looks at the outermost element of the template. It names the page and what it found instead.

## Not written yet

No check of this shape has been built and proven in Vue yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
