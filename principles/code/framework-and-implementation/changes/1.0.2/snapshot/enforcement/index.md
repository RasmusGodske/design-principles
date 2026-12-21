---
type: lookup-reference
title: Framework and Implementation enforcement
description: "How each rule of Framework and Implementation can be checked: mechanically, by review, or not at all."
---

# Framework and Implementation — enforcement

These are suggestions, never implementations: each rule is sorted by how it can honestly be checked, and the pages beside this one sketch the shape of a check. Nothing here is run by the principles themselves. Rules about keys and imports can be read from code; whether a contract names an outcome or a procedure, or whether a shared column is consumed by the framework, cannot.

## Easy to check mechanically
- `framework-and-implementation.implementation-key-permanent`: a key present in the committed list of keys that is missing or changed in the code fails
- `framework-and-implementation.unknown-key-fails-loudly`: resolving a key that is not registered must raise, not return a default or null
- `framework-and-implementation.no-branch-on-key`: a comparison, switch or match on an implementation key inside the framework namespace fails
- `framework-and-implementation.conformance-suite`: a registered implementation not covered by the shared suite, or a suite containing a branch on one, fails
- `framework-and-implementation.engines-never-reach-each-other`: an import from one engine into another fails

## Needs review
- `framework-and-implementation.contracts-name-outcomes`: does this method ask for a result (connected? next page? included?) or prescribe how to get it?
- `framework-and-implementation.framework-vocabulary-neutral`: could the framework be explained without naming any specific implementation?
- `framework-and-implementation.partial-capability-honest`: does the signature let an implementation answer “I do not have one”, or force it to fabricate an answer?
- `framework-and-implementation.shared-columns-consumed`: does the framework branch on, query by, or display this column generically?
- `framework-and-implementation.locker-stays-locked`: does any framework or UI code open a locker, even for just one key?
- `framework-and-implementation.queryable-data-in-private-table`: does an implementation keep queryable state in the locker instead of its own table?
- `framework-and-implementation.post-founding-evidence`: what justifies this living in the shared layer: a second real consumer, or the framework consuming it from every implementation?
- `framework-and-implementation.engine-new-version-new-engine`: does this change alter an existing engine’s behaviour for records already authored under it?
- `framework-and-implementation.records-bind-to-engine`: does each record carry an engine key and get evaluated only by that engine?
- `framework-and-implementation.migration-outside-engines`: does the migration depend only on the engines’ public read and authoring surfaces?

## Not worth enforcing
- `framework-and-implementation.capability-kept-liftable`: checked only when a second consumer appears, which is the moment the lift happens anyway; a rule written earlier would audit imagination
