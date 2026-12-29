---
type: lookup-reference
title: Don't Trust Your Host — rules
description: Every rule of Don't Trust Your Host, each as one statement with its stable key.
---

# Don't Trust Your Host — rules

The host is whoever runs the machines, the network and the storage a system stands on, and whoever gets hold of them. A copy is a backup, a snapshot, an export or a log that is sent elsewhere.

## Rules

- `dont-trust-your-host.stakes-say-from-whom`: The stakes of a system say from whom its data is kept.
- `dont-trust-your-host.disks-are-encrypted`: Every disk that holds data of the system is encrypted.
- `dont-trust-your-host.copies-are-encrypted`: A copy of the data is encrypted before it leaves the system.
- `dont-trust-your-host.key-lies-apart`: The key to a disk or a copy is kept apart from what it opens.
- `dont-trust-your-host.traffic-is-encrypted`: Everything sent between two machines of the system is encrypted.
- `dont-trust-your-host.other-end-proves-itself`: Each end of a connection between two machines proves who it is.
- `dont-trust-your-host.inside-is-no-permission`: The place a request comes from is never the only reason it is let in.
- `dont-trust-your-host.limits-are-written`: What whoever runs the machines can still read is written down.

## Retired

None yet.
