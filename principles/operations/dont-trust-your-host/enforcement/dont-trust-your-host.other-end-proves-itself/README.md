---
type: lookup-reference
title: dont-trust-your-host.other-end-proves-itself
description: The question a reviewer asks about the rule dont-trust-your-host.other-end-proves-itself, and why it exists.
---

# dont-trust-your-host.other-end-proves-itself

Each end of a connection between two machines proves who it is.

## What it checks

Is there a setting anywhere that turns off the check of a certificate or a host key? If the name of the database suddenly led to another machine, would the program notice before it sent its password?

## Why

Encryption alone keeps out whoever listens. It does nothing against whoever answers.
