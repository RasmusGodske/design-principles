---
type: lookup-reference
title: any-moment-can-be-restored.every-change-is-shipped-off-site
description: What a mechanical check of the rule any-moment-can-be-restored.every-change-is-shipped-off-site looks at, and why it exists.
---

# any-moment-can-be-restored.every-change-is-shipped-off-site

Every change to the database is shipped off-site as it happens.

## What it checks

How old the newest change is that has arrived off-site, all the time. It is older than the data the app may lose: somebody is told.

## Why

Shipping stops quietly, and what is missing is only noticed on the day it is needed.
