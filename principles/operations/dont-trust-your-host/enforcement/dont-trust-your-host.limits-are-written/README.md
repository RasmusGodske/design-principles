---
type: lookup-reference
title: dont-trust-your-host.limits-are-written
description: The question a reviewer asks about the rule dont-trust-your-host.limits-are-written, and why it exists.
---

# dont-trust-your-host.limits-are-written

What whoever runs the machines can still read is written down.

## What it checks

Is there a list of what the host, or somebody with full access at the host, can still read? Is the memory of a running machine on it, and each disk that opens itself? Has the owner seen it?

## Why

"It is encrypted" is believed by whoever hears it, and decisions are built on it: which customer to say yes to, which data to put there. The list is what makes it true.
