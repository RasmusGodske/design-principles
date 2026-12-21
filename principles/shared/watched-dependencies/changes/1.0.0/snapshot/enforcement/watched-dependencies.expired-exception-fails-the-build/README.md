---
type: lookup-reference
title: watched-dependencies.expired-exception-fails-the-build
description: What a mechanical check of the rule watched-dependencies.expired-exception-fails-the-build, and why it exists.
---

# watched-dependencies.expired-exception-fails-the-build

An exception whose end date has passed fails the build again.

## What it checks

Does the check read the end date of each exception and fail once it has passed?

## Why

An exception that expires quietly is not an exception, it is a permanent ignore.
