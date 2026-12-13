---
type: lookup-reference
title: Component Packages — rules
description: Every rule of Component Packages, each as one statement with its stable key.
---

# Component Packages — rules

## Rules
- `component-packages.package-is-pure`: A package file, tests included, imports nothing of the application, the request library or the route helper.
- `component-packages.package-imports-listed-only`: A package imports only third-party libraries that its own manifest lists.
- `component-packages.generic-names-no-product`: The generic package names no product in code, comments, sample data or file names.
- `component-packages.layers-keep-direction`: A lower layer never imports a higher one.
- `component-packages.domain-not-connected`: The domain package imports neither the connected layer nor the legacy folder.
- `component-packages.import-through-index`: Outside a component's folder, only the folder's index is imported, apart from its fixtures and its test harness.
- `component-packages.component-has-index`: Every component folder has an index that exports the component.
- `component-packages.component-has-page`: Every component folder has a page with example screens.
- `component-packages.examples-use-fixtures`: A page's examples take their data from the component's fixtures and render with nothing of an application around them.
- `component-packages.fixtures-pure-and-typed`: Fixtures are plain data typed against the component inputs.
- `component-packages.legacy-only-shrinks`: No file is added to the legacy folder.
- `component-packages.legacy-rows-complete`: Every file on the legacy list has a row in the legacy README saying why it is there and what would unblock it.
- `component-packages.trees-mirror`: A frontend module path exists in the backend modules, or is on a list that only shrinks.
- `component-packages.no-baseline-in-package`: Nothing inside a package is on a baseline or suppression list.
- `component-packages.page-follows-shape`: A component page follows the shared section order.
- `component-packages.page-omits-inputs-slots-events`: A component page never lists inputs, slots or events.
- `component-packages.not-pure-is-split`: A component that touches the server is split into a pure part in a package and a thin connected twin.
- `component-packages.connected-layer-thin`: A connected-layer file holds no markup that a pure component could hold.
- `component-packages.link-is-injected`: A pure component receives the framework link component by injection.
- `component-packages.placement-by-question`: A component is placed by the first yes among: it touches the server, it knows a domain concept, otherwise it is generic.
- `component-packages.generated-types-private`: Generated types needed at run time live in a private folder of the domain package.
- `component-packages.generic-component-proposed-first`: A new generic component is proposed to the components owner before it is built.
- `component-packages.replaced-copies-deleted`: The hand-rolled copies a new generic component replaces are deleted in the same change, or marked deprecated.
- `component-packages.deprecation-names-replacement`: A deprecated component names its replacement on its page.

## Retired

None yet.
