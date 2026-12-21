---
type: lookup-reference
title: Concept Families — enforcement
description: Every rule of concept families sorted by how it can be enforced: easy to check mechanically, needs review, or not worth enforcing.
---

# Concept Families — enforcement

These are suggestions, never implementations: the shape of a check, in a few lines, for a project to adapt. Nothing here is run for you.

## Easy to check mechanically

- `concept-families.family-noun-in-name`: a naming test that classes in a family's namespace end with the family's noun.
- `concept-families.one-table-per-family`: a check that each declared family has a README with one table.

## Needs review

- `concept-families.start-or-join`: in the diff, is there a family already, and does the new member join its table?
- `concept-families.one-question`: apply the question test and the listing test.
- `concept-families.family-of-one-is-a-table`: a one-row table exists, and there is no abstraction for a second member who may never come.
- `concept-families.unnamed-family-listed-in-full`: the table includes the members that were there before.
- `concept-families.outliers-listed`: outliers appear in the table with a reason so nobody copies them.
- `concept-families.table-says-difference`: each row has a distinguishing column, not only a name.
- `concept-families.rename-with-the-change`: a reshaped family updates table, names and old-name notes together.
- `concept-families.user-choices-documented`: product docs use the family's member names.

## Not worth enforcing

None.
