---
type: lookup-reference
title: every-secret-has-its-place.replaced-without-standing-still
description: What a mechanical check of the rule every-secret-has-its-place.replaced-without-standing-still looks at, and why it exists.
---

# every-secret-has-its-place.replaced-without-standing-still

A secret can be replaced while the system runs.

## What it checks

A secret is replaced on a schedule, in the ordinary way, while something uses it and is watched for errors. For a while both the old and the new one are accepted, and after that the old one is refused.

## Why

A replacement that has never been tried is put off, also on the day somebody has seen the secret.
