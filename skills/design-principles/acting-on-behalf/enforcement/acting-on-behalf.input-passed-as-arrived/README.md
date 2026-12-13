---
type: lookup-reference
title: 'acting-on-behalf.input-passed-as-arrived: what it checks'
description: 'A request handler passes the actor''s input to the on-behalf service as the action''s typed payload, without building, reshaping or trimming it.'
---

# acting-on-behalf.input-passed-as-arrived

## What it checks

Does the handler only hand over the subject, the payload and the actor, or does it assemble or trim values on the way?

## Why

That is what lets one action be a page form, an API call or an assistant tool without changes.
