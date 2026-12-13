---
type: lookup-reference
title: 'data-view.actor-facts-come-as-data: what it checks'
description: 'A fact about who is looking, such as "the actor is the person themself", is returned by the on-behalf service as data, and a template may choose words by it but never hide anything by it.'
---

# data-view.actor-facts-come-as-data

## What it checks

Where wording depends on who is looking, does it come from a fact the on-behalf service returned, and is it used only for wording?

## Why

Otherwise the template or the data view works the fact out from the actor, and that is a visibility decision in a caller.
