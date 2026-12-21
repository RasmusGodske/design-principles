---
type: lookup-reference
title: deep-modules.support-never-imports-domain
description: "an import from a support module into a domain module fails"
---

# deep-modules.support-never-imports-domain

> No support module imports a domain module.

## What it checks

Support code may use other support code only; any import from the support module into a top-level module that is not support fails.

## Why

Support is generic by construction; the moment it needs a domain’s words it belongs inside that domain.

## A breach, and the known exceptions

A breach is an import, from a module inside the support group, of any module outside it. The report names the import and says what to do: support never depends on a domain, and if it needs a domain's words or data it belongs inside that domain.

Known exceptions: support modules may use each other. A refinement worth adding is that what the running application needs (runtime support) never uses what only tests or development tools need, which keeps test doubles out of the shipped build.

## The baseline

A new repository starts clean and needs none. Existing code usually does not, and a baseline is how it adopts the check without a big-bang cleanup: the breaches that exist today are listed in a file (one entry per file or per count), a breach that is not listed fails, and an entry that is now fixed fails too until it is removed from the list. So the list can only shrink. In a pull request the list may not grow against its base branch. The list is data in the repository, never a switch that turns the check off.

List the offending imports by file. The usual fix is to move the support module into the domain that it speaks for, which removes every entry that module had at once.

## Proving the check works

A fixture support module that imports a domain module must fail with file and line; a support module that imports only another support module must pass, and so must a domain that imports support (the allowed direction). The third case is the one people forget, and without it the check can pass by flagging every edge.
