---
type: lookup-reference
title: 'every-action-answers.shows-running in Script: not written yet'
description: 'No check of this rule has been built and proven in Script yet; the idea only.'
status: not-written-yet
---

# every-action-answers.shows-running in Script

## The idea

A script parses the frontend's components, finds the controls whose handler waits on a request (an awaited call, a form submit, a call to the server), and checks that the same control is bound to the shared busy state of the button or form component. It fails with the file and the control. Controls that exist before the rule go on a list that only shrinks.

## Not written yet

No check of this shape has been built and proven in Script yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
