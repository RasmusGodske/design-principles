---
type: lookup-reference
title: deep-modules.models-closed
description: "a model imported outside its module, other than by another model, fails; the existing ones sit in a shrinking baseline"
---

# deep-modules.models-closed

> A module’s persistence models are imported only inside the module, except by another module’s model for a relation.

## What it checks

No class outside a module imports the module’s models, wherever that class sits, legacy code included. A model importing another module’s model (a relation) is the one exception.

## Why

A model carries save and delete; importing it lets a caller mutate state around the public services, which is the leak the public surface exists to stop.
