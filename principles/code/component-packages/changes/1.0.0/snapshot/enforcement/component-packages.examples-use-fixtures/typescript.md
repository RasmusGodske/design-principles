---
type: how-to-guide
title: component-packages.examples-use-fixtures — TypeScript sketch
description: How a check for component-packages.examples-use-fixtures can be shaped with TypeScript tooling.
---

# component-packages.examples-use-fixtures — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

Mount each example with only the package's own stand-ins (for instance the stand-in link component), so any need for the application fails the render. A grep over the examples folder flags literal arrays of records that do not import a `*.fixtures` file.
