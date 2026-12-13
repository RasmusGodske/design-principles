---
type: index
title: Component Packages — enforcement
description: How each rule of Component Packages can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Component Packages — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `component-packages.package-is-pure`: an import restriction in the package lint configuration, and no application path in its compiler config.
- `component-packages.package-imports-listed-only`: an import-plugin rule checks imports against the package manifest.
- `component-packages.generic-names-no-product`: a script searches the package files for the product name taken from configuration.
- `component-packages.layers-keep-direction`: a layered import restriction in the package lint configuration.
- `component-packages.domain-not-connected`: a forbidden-dependency rule from the domain package to the connected layer and legacy folder.
- `component-packages.import-through-index`: an import restriction in the app lint and a script inside the package.
- `component-packages.component-has-index`: a script lists component folders and checks each has an index.
- `component-packages.component-has-page`: a script checks each folder has a page, and a test renders every example.
- `component-packages.examples-use-fixtures`: the example-rendering test mounts with no application providers, and a script rejects inline rows.
- `component-packages.fixtures-pure-and-typed`: the package type check, plus the purity import restriction on fixture files.
- `component-packages.legacy-only-shrinks`: a script compares disk, list and the base branch's list.
- `component-packages.legacy-rows-complete`: a script matches the list with the rows of the README table.
- `component-packages.trees-mirror`: a script compares the module directories of both trees against an allow list.
- `component-packages.no-baseline-in-package`: a script fails on suppression comments or baseline entries under a package path.

## Needs review

- `component-packages.page-follows-shape`: ask whether the page says when not to use the component and what to use instead.
- `component-packages.page-omits-inputs-slots-events`: ask whether the page restates what the code already states.
- `component-packages.not-pure-is-split`: ask which of the four kinds of impure file this is and where its pure part went.
- `component-packages.connected-layer-thin`: ask whether the connected file has markup of its own.
- `component-packages.link-is-injected`: ask whether a pure component imports a routing library.
- `component-packages.placement-by-question`: ask which of the three questions decided where the component sits.
- `component-packages.generated-types-private`: ask where generated types live and who imports them.
- `component-packages.generic-component-proposed-first`: ask what signal earned the new generic component and who accepted the proposal.
- `component-packages.replaced-copies-deleted`: ask whether the old copies still exist unmarked.
- `component-packages.deprecation-names-replacement`: ask whether the deprecation text links to the replacement and an import ban exists.

## Not worth enforcing

(none)
