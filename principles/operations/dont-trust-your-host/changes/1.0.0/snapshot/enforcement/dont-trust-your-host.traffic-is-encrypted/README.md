---
type: lookup-reference
title: dont-trust-your-host.traffic-is-encrypted
description: How the rule dont-trust-your-host.traffic-is-encrypted can be checked, and why it is worth it.
---

# dont-trust-your-host.traffic-is-encrypted

Everything sent between two machines of the system is encrypted.

## What it checks

Between two machines, on the network they really use, everything is listened to while a program on one sends a known word to a program on the other. The word must not be found. The check listens for traffic outside the encrypted tunnel too, since a tunnel that is up does not mean that everything goes through it.

## Why

A private network is shared more often than one thinks, and a mistake in somebody else's settings makes it less private without telling anybody. A setting that says "on" is not proof: some traffic may go around it.
