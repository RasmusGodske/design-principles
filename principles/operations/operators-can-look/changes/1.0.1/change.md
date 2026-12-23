---
description: The example's test for opening a shell asked the wrong question and always answered no. It now asks the right one.
bump: patch
---

## What changed

The example page's test of whether the read access can open a shell asked about something else and answered "no" to everybody. It now asks about the shell itself. The link to the page also says better what is there.

## Why

A test that cannot fail proves nothing, and this one was about the most dangerous thing the access could allow.

## How to migrate

If you copied the old command from the example, replace it with the new one and look at the answer again.

## How to enforce

No rule changed.
