---
type: lookup-reference
title: Deep Modules enforcement
description: "How each rule of Deep Modules can be checked: mechanically, by review, or not at all."
---

# Deep Modules — enforcement

These are suggestions, never implementations: each rule is sorted by how it can honestly be checked, and the pages beside this one sketch the shape of a check. Nothing here is run by the principles themselves. Rules about depth, the public surface, the module tree and its naming are sorted by how a check can see them: imports and file names can be machine-read; whether a module hides something worth hiding cannot.

## Easy to check mechanically
- `deep-modules.modules-root-only`: a directory shaped like a module (README plus a public surface) found outside the modules root fails
- `deep-modules.readme-present`: a module directory without a README.md fails
- `deep-modules.public-surface-only`: an import from outside a module that reaches anything but its public surface fails
- `deep-modules.models-closed`: a model imported outside its module, other than by another model, fails; the existing ones sit in a shrinking baseline
- `deep-modules.no-junk-drawers`: a folder with a junk-drawer name anywhere in the source tree fails
- `deep-modules.reserved-root-only`: a file or folder at a module root outside the closed list fails
- `deep-modules.role-folder-naming`: a file in a role folder that lacks the role suffix or holds a differently named or a second public type fails
- `deep-modules.no-empty-directories`: an empty directory in the source tree fails
- `deep-modules.dependencies-declared`: an import of another module that its README does not declare (path and description) fails; a baseline of existing gaps only shrinks
- `deep-modules.forbidden-dependency-stated`: a must-not-depend entry without a reason or an instead fails; a hit on one is never baselined
- `deep-modules.no-dependency-cycles`: a cycle among modules in the import graph fails
- `deep-modules.support-under-support`: a support module outside support, or directly under it without a group, or in a group other than runtime, testing or development, fails
- `deep-modules.support-never-imports-domain`: an import from a support module into a domain module fails
- `deep-modules.support-groups-one-way`: an import from the runtime group into the testing or development group fails
- `deep-modules.tests-mirror-modules`: a test file whose path does not mirror an existing source path under the modules root fails
- `deep-modules.no-global-test-helpers`: a global tests/helpers, tests/support or tests/common folder fails
- `deep-modules.no-vague-names`: a class whose name ends in Manager, Helper or Util fails

## Needs review
- `deep-modules.what-it-hides`: does the README name the complexity that would reappear in callers if the module were deleted?
- `deep-modules.deletion-test`: if this module were deleted, would the complexity reappear in several callers, or vanish?
- `deep-modules.one-obvious-place`: can three questions about this part of the product each be answered by exactly one folder?
- `deep-modules.entry-points-thin`: does this handler, command, listener or job do anything but pass its input to a public service?
- `deep-modules.earned-elements`: what gets worse if this optional element is inlined back into its parent?
- `deep-modules.sub-module-owns-something`: what does this sub-module own that is not a page, screen, tab, list, query or picker?
- `deep-modules.no-single-implementation-contract`: does this interface have two implementations today, or is it a family or contract module?
- `deep-modules.parent-public-services-earned`: what does this parent service enforce that no single sub-module can: a cross-sub-module transaction, an invariant, an ordering?
- `deep-modules.family-members-are-modules`: is each member a module under the family module, even a one-class member, with the family named in the singular?
- `deep-modules.family-members-share-one-shape`: could a new member be made by copying a sibling, and do all siblings look alike?
- `deep-modules.family-member-self-contained`: can this member be deleted, or copied into a new sibling, with nothing left behind and nothing missing?
- `deep-modules.family-names-no-member`: does anything in the family module, or above it, list members or find them by scanning paths?
- `deep-modules.module-name-only-for-faces`: is this class the primary public service or the wiring file; if not, why does its name carry the module’s name?
- `deep-modules.support-litmus`: would a product user name it, does it need a domain’s words, do several domains use it?
- `deep-modules.listeners-in-consumer`: does this listener sit in the consumer module, and does only the owning module fire the event?
- `deep-modules.legacy-not-half-converted`: is this module wholly on the explicit public surface, or wholly legacy, or a deliberate extraction?
- `deep-modules.legacy-callers-move-with-code`: did every caller of the migrated code switch to the public surface in this change?
- `deep-modules.no-cross-module-test-reach`: does this test import another module’s factory, fixture or internals, instead of building its data through that module’s creation services or a fixture it offers?
- `deep-modules.data-class-buckets`: is each data class in the bucket for its role: an action’s input, a data view’s output, or a domain value?
- `deep-modules.readme-promises-tested`: for each behaviour the README promises, which test proves it?

## Not worth enforcing
- `deep-modules.name-alternative-homes`: a habit of the author before the code exists; the result is judged by the one-obvious-place review, not by the habit
