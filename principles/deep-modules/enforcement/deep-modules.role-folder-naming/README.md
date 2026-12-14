---
type: lookup-reference
title: deep-modules.role-folder-naming
description: "a file in a role folder that lacks the role suffix or holds a differently named or a second public type fails"
---

# deep-modules.role-folder-naming

> A file in a role folder is named after its one public type, with the role’s suffix.

## What it checks

In each role folder (services, public services, data, enums and so on) every file ends with the role’s suffix, declares one public type, and is named after it.

## Why

The suffix tells the layer without reading the path, and one type per file makes a name searchable and a placement mechanical.

## A breach, and the known exceptions

A breach is a file in a role folder whose name lacks the role's suffix: `invoice.rs` in the services folder where `invoice_service.rs` belongs, `Invoicing.php` where `InvoicingService.php` does. The check is one question per file: does its name end with the suffix of the folder it is in?

Known exceptions are files that are not a type: the folder's index or barrel file (`mod.rs`, `index.ts`, `__init__.py`), a README, and a role whose folder holds registrations or constants rather than types (such a role has no suffix). Say which roles have a suffix in one table; a role missing from it is checked for nothing.

The second half of the rule, one public type per file and named after the file, does need a parser and is a separate, optional step. Start with the suffix: it is the part that needs no parsing, in any language, and it catches most of the drift.

## The fix is mechanical

Rename the file and update its imports. Nothing else changes, so an agent can do it safely, and a reviewer sees only renames. That is why this rule is worth enforcing hard: the cost of a breach is a rename.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

Write the existing misnamed files into the list once, as paths. Each rename removes its entry; a new misnamed file fails; a listed path that now has the suffix fails until it is removed from the list.

## Proving the check works

Keep a tiny fixture tree with the role folders and one file per case: a correctly named file passes; a file without the suffix fails with its path; the folder's index file and a README pass. Run the check on the fixture before the real tree, and make a failing fixture the first test you write.
