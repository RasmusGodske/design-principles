---
type: lookup-reference
title: deep-modules.support-groups-one-way
description: "an import from the runtime group into the testing or development group fails"
---

# deep-modules.support-groups-one-way

> Runtime support never imports testing or development support.

## What it checks

No file under the runtime group imports anything under the testing or development groups.

## Why

If deleting a tool breaks the running product it is runtime; a test helper reaching production code, or the reverse, breaks the claim that the production build can leave those groups out.
