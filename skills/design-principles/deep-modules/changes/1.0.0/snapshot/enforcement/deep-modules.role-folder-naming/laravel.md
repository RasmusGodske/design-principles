---
type: lookup-reference
title: deep-modules.role-folder-naming in Laravel
description: "Pest architecture expectations per role folder."
---

# deep-modules.role-folder-naming in Laravel

Pest architecture expectations per role folder.

```php
foreach (modulePaths() as $ns) {   // one pass per module namespace
    arch("{$ns} services")->expect("{$ns}\\Services")->toHaveSuffix('Service');
    arch("{$ns} payloads")->expect("{$ns}\\Data\\Payloads")->toHaveSuffix('ActionPayloadData');
    arch("{$ns} views")->expect("{$ns}\\Data\\Views")->toHaveSuffix('ViewData');
}
```

One class per file follows from PSR-4 autoloading, which already ties the class name to the file name.
