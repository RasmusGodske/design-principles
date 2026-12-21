---
type: lookup-reference
title: deep-modules.dependencies-declared
description: "an import of another module that its README does not declare (path and description) fails; a baseline of existing gaps only shrinks"
---

# deep-modules.dependencies-declared

> Every cross-module import is declared, with a description, in the importing module’s README.

## What it checks

Reads each module’s README frontmatter (depends_on with paths and a description), resolves every import its own direct files make into another module, and fails on any not covered. Default deny; no inheritance between parent and child.

## Why

Prose drifts from code unnoticed; declaring the contract in frontmatter and checking it turns that drift into a failure in the same turn.

## A breach, and the known exceptions

A breach is a module that uses another module without saying so, or says so without using it. "Using" is any import, and also a path written out in code without an import. Both directions fail: an undeclared use is the rot the rule is about, and a declared dependency that nothing uses is a lie in the README.

Known exceptions, listed once in the check: the language's own library and the framework crates every module may use without declaring; the module itself and the group it sits in (using your own parent is not a dependency); and the name of a sibling file in an import, which is not a crate.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

Start by generating the declarations from today's imports, each with the reason "existing, to be reviewed". From then on a new import fails until it is declared with a real reason, and a declaration that no longer matches an import fails until it is removed, so the lists stay true.

## Proving the check works

Four small fixtures, each failing in its own way: a module that imports another without declaring it; one that uses an external crate without declaring it; one that declares a module it never uses; and one where two modules declare each other (the cycle page). A fifth passes: the same imports, declared. If the passing one is missing, the check can be satisfied by failing everything.
