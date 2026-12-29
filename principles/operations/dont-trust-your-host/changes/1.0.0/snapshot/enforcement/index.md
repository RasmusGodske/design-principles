---
type: index
title: Don't Trust Your Host — enforcement
description: How each rule of Don't Trust Your Host can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing. The good checks try to read the data, and do not ask whether encryption is switched on.
---

# Don't Trust Your Host — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it.

**Try to read it.** A setting says what somebody wanted. The checks worth having take the place of whoever should not get the data, and look: at the disk, at the backup, on the wire. Each is first run against something that is not encrypted, so that one knows it would have seen it.

## Easy to check mechanically

- `dont-trust-your-host.disks-are-encrypted`: ask the machines and the storage which disks are not, and fail when there is one.
- `dont-trust-your-host.copies-are-encrypted`: fetch the newest backup as an outsider would, and look for words that should not be readable.
- `dont-trust-your-host.traffic-is-encrypted`: listen on the wire between two machines while a known word is sent, and fail when it can be read.
- `dont-trust-your-host.inside-is-no-permission`: call each service from the inside without a name, and fail when it answers with more than anybody may see.

## Needs review

- `dont-trust-your-host.stakes-say-from-whom`: does the stakes file say from whom the data is kept, and did the owner say so?
- `dont-trust-your-host.key-lies-apart`: whoever takes the disk, or gets into the store of backups: does the key come with it?
- `dont-trust-your-host.other-end-proves-itself`: put something else at the other end: does the connection fail?
- `dont-trust-your-host.limits-are-written`: can the owner say, from the page alone, what is not protected?

## Not worth enforcing

(none)
