---
type: lookup-reference
title: self-describing-secrets.no-secret-in-logs
description: The question a reviewer asks about the rule self-describing-secrets.no-secret-in-logs, and why it exists.
---

# self-describing-secrets.no-secret-in-logs

No secret value appears in the logs.

## What it checks

Do the logs ever carry a value: a header, a connection string, a request body, a failed-login message?

## Why

Logs are read widely and kept long, and a secret in them is exposed to everyone who can read them.
