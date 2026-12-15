---
type: lookup-reference
title: personal-data-has-a-purpose.other-places-entered-and-reviewed
description: The question a reviewer asks about the rule personal-data-has-a-purpose.other-places-entered-and-reviewed, and why it exists.
---

# personal-data-has-a-purpose.other-places-entered-and-reviewed

Every file store, outside service, log and error report, and backup that holds personal data has an entry in the register.

## What it checks

A reviewer lists the file stores, outside services, log destinations and backups in the project and asks of each: where is its entry? Whenever one is added or changed, the register is read again.

## Why

These places cannot be listed by a test, so a person has to ask.
