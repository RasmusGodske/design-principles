---
type: lookup-reference
title: 'single-chokepoint-per-fact.manual-and-automatic-share-creation: what it checks'
description: 'Automatic and manual ways of creating the same record go through the same service.'
---

# single-chokepoint-per-fact.manual-and-automatic-share-creation

## What it checks

Does a controller build a record field by field while a creation service for that record exists elsewhere?

## Why

A rule change must be one edit that every button and job receives at once.
