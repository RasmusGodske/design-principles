---
type: lookup-reference
title: 'acting-on-behalf.refusals-match-the-page in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# acting-on-behalf.refusals-match-the-page in Rust

A table test over the router in process: for each (actor, action) pair whose action list says absent, send the request directly and assert the status and an empty detail; for blocked pairs, assert the response carries the stable reason code the action list carried.
