---
type: lookup-reference
title: deep-modules.role-folder-naming
description: "a file in a role folder that lacks the role suffix or holds a differently named or a second public type fails"
---

# deep-modules.role-folder-naming

> A file in a role folder is named after its one public type, with the role’s suffix.

## What it checks

In each role folder (services, public services, data, enums and so on) every file ends with the role’s suffix, declares one public type, and is named after it.

## Why

The suffix tells the layer without reading the path, and one type per file makes a name searchable and a placement mechanical.
