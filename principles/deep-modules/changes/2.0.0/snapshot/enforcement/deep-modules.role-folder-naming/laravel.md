---
type: lookup-reference
title: 'deep-modules.role-folder-naming in Laravel'
description: 'Where the role folders are in a Laravel application and what their suffixes are; the check itself is in the README.'
status: carried-by-readme
---

# deep-modules.role-folder-naming in Laravel

The check is the one in the README: a file-name check over the role folders, no parsing.

## In this stack

- Role folders sit in each module under `app/Modules/<Domain>/`: `Services/` and `Public/Services/` (suffix `Service`), `Data/` (the data classes, suffix `Data`), `Enums/` (none: an enum is named after what it lists), `Models/` (none: a model is named after the thing).
- A file is `<Name><Suffix>.php`; PSR-4 already ties the class name to the file name, so the check never needs to open a file.
- Index-like files to skip: none in PHP; service providers sit at the module root, outside the role folders.
- Where to run it: a Pest architecture test is the natural home (`arch()->expect('App\\Modules')->classes()->toHaveSuffix(...)` per folder) and works without parsing by hand; a script over the file names is the same check without the framework.
