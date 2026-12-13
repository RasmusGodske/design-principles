---
type: lookup-reference
title: Deep Modules rules
description: "Every rule of Deep Modules, one statement each, with its stable key."
---

# Deep Modules — rules

## Rules
- `deep-modules.modules-root-only`: Every module lives under the one modules root, never loose beside it.
- `deep-modules.readme-present`: Every module has a README.md.
- `deep-modules.public-surface-only`: Code outside a module imports only what the module publishes.
- `deep-modules.models-closed`: A module’s persistence models are imported only inside the module, except by another module’s model for a relation.
- `deep-modules.no-junk-drawers`: No folder named helpers, util, common, shared or misc exists anywhere in the source tree.
- `deep-modules.reserved-root-only`: A module’s root holds only its README, its wiring file and the reserved role folders.
- `deep-modules.role-folder-naming`: A file in a role folder is named after its one public type, with the role’s suffix.
- `deep-modules.no-empty-directories`: No directory in the source tree is empty.
- `deep-modules.dependencies-declared`: Every cross-module import is declared, with a description, in the importing module’s README.
- `deep-modules.forbidden-dependency-stated`: Every forbidden dependency a module declares carries a reason and a better route.
- `deep-modules.no-dependency-cycles`: The graph of module dependencies has no cycle.
- `deep-modules.support-under-support`: Every support module lives under the one support module, in the group for when it is needed.
- `deep-modules.support-never-imports-domain`: No support module imports a domain module.
- `deep-modules.support-groups-one-way`: Runtime support never imports testing or development support.
- `deep-modules.tests-mirror-modules`: A test lives at its subject’s source path with the test root substituted, keeping the modules segment.
- `deep-modules.no-global-test-helpers`: No test helper folder exists outside a module’s own test subtree.
- `deep-modules.no-vague-names`: No class is named with Manager, Helper or Util.
- `deep-modules.what-it-hides`: A module’s README says what the module hides, not only what it contains.
- `deep-modules.deletion-test`: Deleting a module would make several callers carry the work it hides.
- `deep-modules.one-obvious-place`: Every thing in the tree has exactly one obvious place that someone who knows the product, not the code, would find.
- `deep-modules.entry-points-thin`: An entry point only delegates; no state change originates in it.
- `deep-modules.earned-elements`: Every optional structural element (internal services, wiring file, contract, sub-module, family) is justified by the deletion test.
- `deep-modules.sub-module-owns-something`: A sub-module owns a record or a rule of the domain, never only a way of presenting it.
- `deep-modules.no-single-implementation-contract`: A published contract has at least two implementations, or is a family’s contract, or belongs to a contract module.
- `deep-modules.parent-public-services-earned`: A parent module has public services only when it hosts orchestration its sub-modules cannot.
- `deep-modules.family-members-are-modules`: Every member of a family is a module under the family module, whatever its size.
- `deep-modules.family-members-share-one-shape`: All members of a family have the same shape.
- `deep-modules.family-member-self-contained`: A family member carries its own tests, fakes, fixtures, entry points and pages inside itself.
- `deep-modules.family-names-no-member`: No code above a family member names or lists the members.
- `deep-modules.module-name-only-for-faces`: A class carries its module’s name only when it is the module’s face toward an outsider.
- `deep-modules.support-litmus`: A module is a support module only if no product user would name it and it needs no domain’s words, and it is used by several domains.
- `deep-modules.listeners-in-consumer`: An event listener lives in the module that reacts, never in the module that fires the event.
- `deep-modules.legacy-not-half-converted`: A module publishes either explicitly or by kind, never both, and an old area gets no public folder for one new file.
- `deep-modules.legacy-callers-move-with-code`: When old code is migrated into a module, its callers move to the public surface in the same change.
- `deep-modules.no-cross-module-test-reach`: A module’s tests build their data from the module’s own fixtures, never from another module’s.
- `deep-modules.data-class-buckets`: Action payloads, view data and domain data classes sit in three separate buckets, each with its own suffix.
- `deep-modules.readme-promises-tested`: A module’s README promises nothing its tests do not prove.
- `deep-modules.name-alternative-homes`: Before placing a new class, two alternative homes are named and the strongest is chosen.

## Retired
