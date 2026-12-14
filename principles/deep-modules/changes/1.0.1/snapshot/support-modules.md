---
type: binding-rule
title: Support Modules
description: Is this a domain or a support module? A litmus test, where support modules live (under one support module, grouped into runtime, testing and development by what breaks without them), and why they never depend on a domain.
---

# Support Modules

> **A support module is a tool the code needs that no one using the product would ever name. It supports other modules rather than offering a feature of its own. All support modules live under one parent module, `support`, and a support module never depends on a domain: domains use support, never the other way round.**

## Why this exists

The top of the module tree should read like the product: identity, invoices, messaging. A person who uses the product, not the code, should recognise every name there ([one obvious place](one-obvious-place.md)).

Every codebase also needs tools that are not features: a shape for "refused, and here is why", type generation for the frontend, a guard that blocks unexpected network calls in tests, test helpers. They are used everywhere, so they cannot live inside one domain, and they are not domains, so they should not sit beside them pretending to be one. Under one parent, the domains read as the product, and `support` reads as the code's own toolbox: open it when you need a tool, not when you look for a feature.

## The litmus test: what kind of module is this?

Ask in order; the first yes decides.

1. **Would someone who uses the product name it?** ("invoices", "users", "messaging") → it is a **domain** (or part of one: apply [one obvious place](one-obvious-place.md) to find where).
2. **Does it need to know any domain's words or data to do its job?** → it belongs **inside that domain**, as a sub-module or internal code, even if it looks technical.
3. **Is it used, or meant to be used, by several domains, without knowing any of them?** → it is a **support module**, under `support`.
4. **None of the above** (technical, but only one domain uses it) → it stays **inside that domain** until a second domain needs it; then it moves to `support`.

## Support is grouped by when it is needed

Two support modules side by side should be related. So `support` never holds support modules directly; it holds one group per moment the code is needed, and every support module lives in exactly one. To place one, ask **what breaks if you delete it?**

| If deleting it breaks | It lives in |
|---|---|
| The running product | `support/runtime` (a refusal shape, secure defaults) |
| Only the tests | `support/testing` (fakes, a guard against real network calls) |
| Only the development workflow | `support/development` (type generation, seed data, local tools) |

The groups are enforced, not just named:

- **Runtime support never depends on testing or development support.** A test helper reaching production code is a failed check.
- **The production build may leave the testing and development groups out entirely.**

A new group (for example `support/ci`) is added only when a module breaks something none of the existing groups covers; never as a home for one module that could fit an existing group.

## The rules

1. **All support modules live under `support`, in the group for when they are needed.** Each is a normal module, with the same rules as any other: a README, a public surface, declared dependencies, role folders.
2. **A support module never depends on a domain.** If it needs to know about one, the litmus test sends it into that domain.
3. **A support module is generic.** Its names and examples say nothing about the product: `Refusal`, not `InvoiceRefusal`. A domain that needs a product-specific version builds it on top, in its own module.
4. **Support is not a dumping ground.** "Helpers", "utils", "common" are not support modules. Each has a name that says what tool it provides and passes the and-test of [every action through a service](../every-action-through-a-service/README.md).

## Red flags

- A support module that imports a domain module.
- A domain-sounding name under `support` (`support/invoice-…`).
- A tool every domain uses, copied into each of them instead of living once under `support`.
- A support module named for a grab bag (`support/helpers`, `support/common`).
