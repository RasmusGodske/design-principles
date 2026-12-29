---
type: lookup-reference
title: dont-trust-your-host.inside-is-no-permission
description: How the rule dont-trust-your-host.inside-is-no-permission can be checked, and why it is worth it.
---

# dont-trust-your-host.inside-is-no-permission

The place a request comes from is never the only reason it is let in.

## What it checks

Every service is called from inside the network, without a sign-in and without a key. It must refuse, unless it is on the list of what anybody may read.

## Why

The inside is where everybody ends up who has got through anything at all. A service that asks nobody for a name is then the next step, and the log cannot say who it was.
