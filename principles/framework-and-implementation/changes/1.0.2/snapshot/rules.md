---
type: lookup-reference
title: Framework and Implementation rules
description: "Every rule of Framework and Implementation, one statement each, with its stable key."
---

# Framework and Implementation — rules

## Rules
- `framework-and-implementation.implementation-key-permanent`: Every implementation has a permanent key that is minted once, never renamed and never reused.
- `framework-and-implementation.unknown-key-fails-loudly`: The registry fails with an error on an unknown key and never falls back silently.
- `framework-and-implementation.no-branch-on-key`: Framework code never branches on an implementation’s key.
- `framework-and-implementation.conformance-suite`: One conformance suite runs against every registered implementation, with no branch for any of them.
- `framework-and-implementation.engines-never-reach-each-other`: No engine imports another engine.
- `framework-and-implementation.contracts-name-outcomes`: A framework contract names an outcome the framework needs, never a procedure an implementation follows.
- `framework-and-implementation.framework-vocabulary-neutral`: No name in the framework’s schema, interfaces or enums comes from one implementation’s vernacular.
- `framework-and-implementation.partial-capability-honest`: A capability only some implementations have is declared as optional in the contract.
- `framework-and-implementation.shared-columns-consumed`: A column on a shared table exists only when the framework itself consumes its value.
- `framework-and-implementation.locker-stays-locked`: The framework never reads, branches on or validates the contents of an implementation’s locker.
- `framework-and-implementation.queryable-data-in-private-table`: Data an implementation must query lives in a table that the implementation owns.
- `framework-and-implementation.post-founding-evidence`: After the first implementation exists, shared code enters the framework only through a second consumer or a declared new demand.
- `framework-and-implementation.engine-new-version-new-engine`: An engine is never rewritten in place; a new version is a new engine with a new key.
- `framework-and-implementation.records-bind-to-engine`: Every authored record stores the key of the engine it was authored under.
- `framework-and-implementation.migration-outside-engines`: The transform between two engine versions lives in a module outside both engines.
- `framework-and-implementation.capability-kept-liftable`: A capability built inside one implementation is kept separated and documented so that lifting it later is mechanical.

## Retired

None yet.
