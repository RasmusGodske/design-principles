---
type: lookup-reference
title: Explicit Events — rules
description: Every rule of Explicit Events, each as one statement with its stable key.
---

# Explicit Events — rules

## Rules
- `explicit-events.side-effect-in-handler`: Work that changes something outside the component or record runs in the handler of the event that caused it.
- `explicit-events.no-watcher-requests`: A watcher callback sends no request, navigation or form submit.
- `explicit-events.watcher-exception-says-why`: A watcher kept because no event exists to hang the work on says why, next to it.
- `explicit-events.handler-is-awaitable`: A component whose event starts work takes the handler as a function prop.
- `explicit-events.handler-reports-result`: A handler returns nothing, or a promise of short sentences saying what a person sees change.
- `explicit-events.one-result-helper`: How a request's answer becomes a handler's results lives in one helper, not in each handler.
- `explicit-events.handler-settles-own-failure`: A handler reached from a native event or a plain emit settles a failed request itself and never leaves a rejected promise.
- `explicit-events.convert-when-touched`: A file changed for another reason moves to the explicit form in the same change.
- `explicit-events.baseline-only-shrinks`: The list of known remaining violations never gains an entry.
- `explicit-events.no-model-events-for-business-work`: No model event or observer sends, bills or syncs; the caller invokes that work explicitly.
- `explicit-events.model-events-only-for-every-write`: A model event holds only what must be true for every write of that model, whoever made it.
- `explicit-events.caller-invokes-service`: A controller or on-behalf service calls the one service method that does the work, visibly at the call site.
- `explicit-events.unchanged-save-changes-nothing`: Opening something and saving it unchanged leaves what is stored exactly as it was, also when it is stored in an older format.
- `explicit-events.format-moved-by-migration`: Stored data moves to a new format in a migration, never in somebody's save.

## Retired

None yet.
