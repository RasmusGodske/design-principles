---
description: A new principle in the operations family, Don't Trust Your Host - whoever has the machines does not thereby have the data, so disks, copies and traffic are encrypted, each end proves who it is, the inside is no permission, and what the host can still read is written down.
---

## What changed

A new principle, Don't Trust Your Host, the ninth in the operations family. The disks of a system, the copies that leave it and everything sent between its machines are encrypted, on a private network too. Each end of a connection proves who it is, and coming from the inside is never the only reason to be let in. The keys lie apart from what they open. How far it goes is read from the stakes, which get one more line: from whom is the data kept? The principle also says plainly what encryption does not do.

## Why

Data is most often lost to people who never broke in: a replaced disk, a backup in a rented store, a private network that was less private than somebody thought. None of the other principles covered data that lies on a disk or is on its way. And "it is encrypted" is often believed to mean more than it does.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Ask the owner from whom the data must be kept, and write the answer in the stakes file.
3. Give each key a second place where a person can find it, before anything is encrypted with it.
4. Start with the copies, then the traffic between machines, then the disks. An existing disk is usually encrypted by moving the data to a new one.
5. Write down what the host can still read.

## How to enforce

The checks worth building try to read the data: `dont-trust-your-host.disks-are-encrypted`, `dont-trust-your-host.copies-are-encrypted`, `dont-trust-your-host.traffic-is-encrypted` and `dont-trust-your-host.inside-is-no-permission`. The others need review. No guide is written from a proven check yet; each page says so and holds the idea.
