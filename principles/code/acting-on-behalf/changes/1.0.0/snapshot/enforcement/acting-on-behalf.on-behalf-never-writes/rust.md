---
type: lookup-reference
title: 'acting-on-behalf.on-behalf-never-writes in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# acting-on-behalf.on-behalf-never-writes in Rust

A text check over the on-behalf folder: no import of the model, database or outbound-client modules, so a table is written only in the entity's own creation, update or deletion service.
