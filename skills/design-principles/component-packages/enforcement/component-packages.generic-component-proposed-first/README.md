---
type: lookup-reference
title: component-packages.generic-component-proposed-first
description: The question a reviewer asks about the rule component-packages.generic-component-proposed-first, and why it exists.
---

# component-packages.generic-component-proposed-first

A new generic component is proposed to the components owner before it is built.

## What it checks

A reviewer looks for the proposal (name, folder, purpose, code that moves onto it), or for a component kept local to the page that needs it.

## Why

A generic component is a promise to the whole application; building it silently grows the surface nobody owns.
