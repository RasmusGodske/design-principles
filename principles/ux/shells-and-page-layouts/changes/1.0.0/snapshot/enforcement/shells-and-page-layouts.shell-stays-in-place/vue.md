---
type: lookup-reference
title: 'shells-and-page-layouts.shell-stays-in-place in Vue: not written yet'
description: 'No check of this rule has been built and proven in Vue yet; the idea only.'
status: not-written-yet
---

# shells-and-page-layouts.shell-stays-in-place in Vue

## The idea

With Inertia, one browser test per shell is enough, between two of its pages. Follow a real link in the test. Opening the second address directly loads everything again, and would fail for a shell that is fine. A page that still wraps itself in the shell can also be found without a browser: a lint fails a shell used as an element in a page's template.

## Not written yet

No check of this shape has been built and proven in Vue yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
