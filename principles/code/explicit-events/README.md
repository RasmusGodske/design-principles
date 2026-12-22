---
type: concept-explainer
title: Explicit Events
description: 'Why a side effect (a request, a save, a navigation) follows an explicit event a person or an agent triggers, never a watcher: a handler runs the same code for every cause, can be awaited, and says what it did. Open when a request is made from a watcher, when a component gets a new agent-aware event, when a handler must report what it did, or when an observer or model event does work a caller should have asked for.'
---

# Explicit Events

> **Side effects follow explicit events, never watchers.** Work that changes something outside the component or record (a request, a write, a reload, a notification) runs in the handler of the event that caused it: the click, the change, the submit, the action called by the controller. It never runs because a watched value changed. On the server: no model events or observers for business logic; the caller invokes the work explicitly. In a user interface: no watcher that sends a request or reloads; the event's handler does it. Allowed: syncing to the URL or route, to local storage, and adapting an outside library. Existing watchers are converted when touched.

Start with a story. A filter panel watches its `filters` object and reloads the order list whenever it changes. It works until the page is reset from the server, or an automated client sets two fields in a row: the watcher fires for the reset, fires twice for the client, and each time sends a request nobody asked for. Whoever made the change cannot tell which request answers it, and the person sees the list flicker. The cause of the reload was never named; it was whatever happened to touch the value.

An explicit event names the cause. A change handler runs when a person changes the filter, and anything that plays the same gesture (a test, an assistant driving the page) runs the same handler. The handler can return what it did, and whoever triggered it can wait for that.

## The rule

1. **A handler makes the request, not a watcher.** Inside a watcher callback (the reactive "run this when that changed" kind) there is no request, navigation or form submit. A watcher may keep local state in step with other local state. A project that can check this statically does so with a lint rule.
2. **A component that starts something lets its handler be awaited.** A plain emitted event throws away what a listener returns, so a component whose event starts work (a save, a reload) takes the handler as a function prop and calls it itself, returning what the handler returned. Whoever pressed the control, a person or a client driving the page, can then wait for exactly the work it started, never for a time window.
3. **A handler says what it did.** It returns nothing (done at once), or a promise of what a person sees change: short sentences (an order was saved, three rows were loaded, a field has an error). Results are feedback for the one who triggered the event, not a classification of writes. How a request's answer becomes those results lives in one helper, not copied into every handler.

## The same rule on the server

Work a caller should have asked for is not hidden in a model event or an observer. A controller (or an on-behalf service) calls the one service method that does the work and the work is visible at the call site. Model events stay for what must hold for every write of that model whoever made it (a guard, a derived column), never for sending, billing or syncing.

## Saving without a change changes nothing

**If you open something and save it without changing anything, what is stored stays exactly as it was. That also goes for data stored in an older format. Moving stored data to a new format is done by a migration, never by somebody's save.**

Somebody opens a price list, looks around and presses save. The editor filled in a default for a setting the list never had, and writes it back with the rest. Nobody asked for that, nobody notices, and weeks later the invoices look different. The change had no event that named it, only a save that meant something else. A migration does the same work on purpose: it can be tried first, counted and undone.

## Examples

Neutral pseudocode:

```
# ✅ the request follows the event; the handler is awaited and says what happened
<SaveButton onSave={saveOrder}>Save</SaveButton>

async saveOrder():
    await orderService.save(order)
    return ["The order was saved."]

# ❌ the request follows a value, whoever or whatever changed it
watch(filters, () => request("/orders", filters))
```

A component that edits a value can report its own change ("Status changed to Shipped.") from its label and new value; the handler's results come after it.

A handler reached from a native event (a form's submit, a key press) or a plain emit has nobody to hand its promise to: it settles a failed request itself (the page shows the failure) and never leaves a rejected promise behind.

For a framework's spelling see the framework exampless: [Vue](examples/vue/README.md), [Laravel](examples/laravel/README.md).

## Allowed exceptions

- Syncing to the URL or route, to local storage, and adapting an outside library are allowed.
- A watcher that really has no event to hang on (a value the page cannot hear a change event from) says why, next to it.
- A component that does not take an awaited handler yet keeps its plain event until it is converted; the project tracks the remaining ones in its lint baseline.

## Convert when touched

Nobody converts a page for its own sake. A file that is changed for another reason is moved to the explicit form in the same change: its plain event on a component that takes an awaited handler is converted, its request in a watcher moves into the handler of the event behind it, and its entry in the lint baseline goes.

## How it relates

It is [Single Chokepoint per Fact](../single-chokepoint-per-fact/README.md) for the moment a side effect starts: one place, named by its cause. It is what lets [Acting on Behalf](../acting-on-behalf/README.md) hold for a client driving the browser: it presses the same control a person does, so the same handler, and the same checks, run.
