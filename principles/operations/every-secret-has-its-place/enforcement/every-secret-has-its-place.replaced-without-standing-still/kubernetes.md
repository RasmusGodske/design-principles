---
type: lookup-reference
title: 'every-secret-has-its-place.replaced-without-standing-still in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# every-secret-has-its-place.replaced-without-standing-still in Kubernetes

## The idea

Give the replacement a new name instead of writing over the old one, and let the programs point at the new name in a change of its own. Then going back is going back one merge. The test makes the change, watches the service for errors, and then tries the old secret, which must be refused.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
