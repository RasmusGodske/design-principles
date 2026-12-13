---
type: concept-explainer
title: "Example: An Action Check Support Module"
description: One way to give every may_ and can_ function the same answer shape — a small action check support module (allowed, or a refusal with a reason key and message) — and how authorization, business rules, on-behalf services and the interface use it.
---

# Example: An Action Check Support Module

*A suggestion, not a rule. [Authorization services](../authorization-services.md) only requires that a check returns allowed or a refusal with a reason; this is one way to build that, once, for every module. The same example in Laravel spelling is in [the framework examples](../examples/laravel/README.md).*

## The module

The answer shape is the same for every domain and knows nothing about any of them, so it is a [support module](../../deep-modules/support-modules.md), a runtime one (the running product breaks without it):

```
support/modules/runtime/modules/action-check/
  README.md
  public/
    data/
      action-check      allowed, or a refusal
      refusal           reason key + message
    contracts/
      refusal-reason    what a module's reason enum implements
```

```
type Refusal
    reasonKey: string     # stable: "invoice.archived"
    message:   string     # for people: "Archived invoices cannot be changed."

type ActionCheck
    allowed() -> ActionCheck
    refused(reason: RefusalReason) -> ActionCheck

    isAllowed() -> bool
    refusal() -> Refusal or none

    # The first refusal of several checks, or allowed.
    firstRefusal(checks...) -> ActionCheck
```

## Each module owns its reasons

The reasons belong to the domain, so they live in it, in one enum per module, listing every way its actions can be refused:

```
enum InvoiceRefusalReason implements RefusalReason
    Archived  = "invoice.archived"
    NotOnTeam = "invoice.not_on_team"

    message() -> string
        Archived  -> "Archived invoices cannot be changed."
        NotOnTeam -> "Only members of the invoice's team can change it."
```

## How the pieces use it

- **Authorization** (about the person):
  `InvoiceAuthorizationService.mayUpdateThisInvoice(actor, invoice) -> ActionCheck`
- **Business rule** (about the thing, whoever acts), in the action's own service, run first by the action itself:
  `InvoiceUpdateService.canUpdate(invoice) -> ActionCheck`
- **On-behalf service** combines them and acts only when allowed:
  `ActionCheck.firstRefusal(authorization.mayUpdateThisInvoice(actor, invoice), updates.canUpdate(invoice))`
- **View data** carries the same combined check (`updateCheck`), generated to the frontend's types.
- **Interface**: hidden when the "any" check refuses; shown disabled, with the refusal's message as its tooltip, when the "this" check refuses.

## Why this shape

- One type everywhere, so a page, a test and an API response read a refusal the same way.
- The key is for code and tests; the message is for people. Tests assert the key, so rewording a message breaks nothing.
- The reasons sit in one enum per module, so every way an action can be refused is readable in one file.
