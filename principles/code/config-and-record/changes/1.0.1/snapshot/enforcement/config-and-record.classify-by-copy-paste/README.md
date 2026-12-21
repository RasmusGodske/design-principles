---
type: lookup-reference
title: config-and-record.classify-by-copy-paste
description: The question a reviewer asks for the rule "Every entity is classified as Config or Record by whether a pasted copy would still mean something in another environment."
---

# config-and-record.classify-by-copy-paste

> Every entity is classified as Config or Record by whether a pasted copy would still mean something in another environment.

## What it checks

For each new or changed entity, a reviewer asks: pasted into another environment (another tenant, another database, a fresh install), would it still mean something? Yes means Config, no means Record. Is the entity modelled as the kind the answer gives?

## Why

Identity, references and portability all follow from the kind, so a wrong classification gives every later decision the wrong default.
