---
type: index
title: Working Agreements — enforcement
description: How each rule of Working Agreements can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Working Agreements — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `working-agreements.placed-in-known-folder`: a script finds agreement files and checks their folder.
- `working-agreements.root-index-lists-all`: a script compares agreement files with the links of the root index.
- `working-agreements.module-index-lists-all-below`: a script walks up from each agreement and checks each containing module index links it.
- `working-agreements.link-says-when`: a script checks the text after each agreement link in an index.
- `working-agreements.opens-with-read-when`: a script compares the first line after the title with the text of each index link.
- `working-agreements.module-agreement-has-checks`: a script looks for the checks heading and a numbered list in every module agreement.
- `working-agreements.rule-has-level`: a script checks that rule lists sit under one of the two level headings.

## Needs review

- `working-agreements.agreement-change-says-so`: ask whether the description says it changes an agreement.
- `working-agreements.deepest-folder-placement`: ask which code the agreement governs and whether any deeper folder contains all of it.
- `working-agreements.root-says-how-to-ask`: ask whether there is one place saying how to ask and whether it states that unblocked work carries on.
- `working-agreements.is-an-agreement`: ask whether the sentences name a person, a role or a check that ends in asking someone.
- `working-agreements.not-duplicated-across-siblings`: ask whether the same agreement text exists in two sibling modules.
- `working-agreements.traces-to-person-decision`: ask whose decision this agreement records.
- `working-agreements.agreement-change-waits-for-owner`: ask whether the description says it changes an agreement and whether the owner has approved.
- `working-agreements.pull-request-states-task-and-checks`: ask whether the description lets a reviewer tell a wanted change from an unrequested one.

## Not worth enforcing

- `working-agreements.deleted-with-its-code`: a broken index link already fails the placement and index checks, so no separate check is worth building.
