---
type: lookup-reference
title: component-packages.link-is-injected
description: The question a reviewer asks about the rule component-packages.link-is-injected, and why it exists.
---

# component-packages.link-is-injected

A pure component receives the framework link component by injection.

## What it checks

A reviewer checks links in packages use the injected link and a prop for the address built by the connected side.

## Why

Injection lets the same component be shown and tested with a stand-in.
