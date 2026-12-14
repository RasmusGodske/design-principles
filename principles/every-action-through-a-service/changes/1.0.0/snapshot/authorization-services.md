---
type: binding-rule
title: Authorization Services
description: Read when deciding who may do what — one authorization service per module holds the rules about the person acting, answers "may they do this to any" and "to this one", and returns an action check with a reason, never a bare yes/no. Business rules about the thing itself live in the action's own service.
---

# Authorization Services

Part of [every action through a service](README.md).

## Why they exist

The rules about who may do what need one home per module. Spread over pages, endpoints and tools, every copy drifts, and the one that forgets is a hole. In one service, every [on-behalf service](on-behalf-services.md) asks the same place, and a reviewer reads a module's access rules in one file.

## Two kinds of rule, two homes

- **Rules about the person acting** ("only admins", "only the owner's team") live in the module's **authorization service**, `<Module>AuthorizationService`.
- **Rules about the thing itself, that hold whoever acts** ("an archived invoice cannot change", "an approval must be signed by the employee's manager", "nothing may depend on it before it is deleted") are **business rules**. They live in the action's own service as a `can_` function (`can_delete`, `can_approve`), and the action always runs it first, so no caller, a job included, can skip it.

The test: *would the rule still hold if no person were involved?* If yes, it is a business rule. If it only limits who may act, it is authorization.

## The rules

1. **One authorization service per module**, named `<Module>AuthorizationService`, in its services folder. It is a normal service, called explicitly; no framework discovery or gate.
2. **The scope is in the name.** `may_update_any_invoice(actor)` asks whether this person may update invoices at all (used to show a button or list a tool). `may_update_this_invoice(actor, invoice)` asks about one record, at call time. Actions with no record (create, list) have only the first form.
3. **It returns an action check, never a boolean.** An action check is either allowed or a refusal with a stable reason key (`invoice.archived`) and a message a person can read ("Archived invoices cannot be changed"). Code and tests compare the key; the interface shows the message, for example on a disabled button. Each module keeps its reasons in one enum in its data folder. The action check type itself is defined once, as a support module every module uses; [an action check support module](examples/action-check.md) shows one way to build it.
4. **It only asks about the person.** Business rules belong to the action's service (above). It may ask other modules' query services for facts it needs (is this person on that team?).
5. **It never checks sign-in.** Whether anyone is signed in is decided once, by the middleware of the route group ([URL paths are a tree](../url-paths-are-a-tree/README.md)); an authorization service that tests it is a rule someone else can forget.
6. **The on-behalf service combines both.** It asks the authorization service, then the action's `can_` function, and returns the first refusal. The same combined check is what view data carries, so the interface and the action never disagree.

## Red flags

- An authorization function returning a bare boolean, or a refusal without a reason.
- A name that does not say its scope (`can_update`, `could_update`).
- A business rule only in the authorization service, so a job can break it.
- An authorization service that checks sign-in.
- A page or handler deciding access itself instead of reading the combined check.
