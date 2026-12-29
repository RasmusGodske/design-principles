---
type: lookup-reference
title: dont-trust-your-host.disks-are-encrypted
description: How the rule dont-trust-your-host.disks-are-encrypted can be checked, and why it is worth it.
---

# dont-trust-your-host.disks-are-encrypted

Every disk that holds data of the system is encrypted.

## What it checks

Every disk that is in use: those of the services and the machines' own. Each says whether it is encrypted, and the check reads the answer from the running system and not from the settings, since a setting often counts only for disks that are made after it.

## Why

Disks are replaced, copied and sold by people who never knew what was on them. It is also the breach nobody notices, since nothing stops working.
