---
type: lookup-reference
title: detachable-domain.services-speak-data
description: "a public service method with a model in a parameter or return type fails"
---

# detachable-domain.services-speak-data

> A domain service’s public methods take and return data classes, never persistence models.

## What it checks

Inspects the parameter and return types of every public method on the public services of a domain and fails when one is a persistence model, a collection of models or a query builder.

## Why

The data interface is what detaches callers from the model; one model in a signature drags a connection, lazy relations and local identity across the boundary.
