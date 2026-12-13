---
type: lookup-reference
title: Config and Record — rules
description: Every rule of config and record as one statement with its stable key, for projects that cover, check or review them one by one.
---

# Config and Record — rules

## Rules

- `config-and-record.classify-by-copy-paste`: Every entity is classified as Config or Record by whether a pasted copy would still mean something in another environment.
- `config-and-record.config-without-primary-key`: The pure value of a Config carries no database primary key.
- `config-and-record.config-authored-key`: A Config is identified by an authored key that is unique within a scope.
- `config-and-record.key-wrapper-on-demand`: A Config's stored key is attached through a wrapper built only when a caller needs it.
- `config-and-record.record-inline-id`: A Record carries its id inline as a plain field.
- `config-and-record.record-id-opaque`: Logic never computes on a Record's id or looks it up in a database.
- `config-and-record.reference-by-key`: A data contract refers to other things by authored key or handle, never by a raw database row number.
- `config-and-record.mint-ids-at-authoring`: When nothing has a natural name, the id is minted by the authoring code before any row exists.
- `config-and-record.authorable-without-database`: A Config graph can be built, cross-referenced and validated in memory with no database.
- `config-and-record.external-pointer-not-identity`: An external-origin pointer is kept as a separate attribute and never serves as an entity's identity.

## Retired

None yet.
