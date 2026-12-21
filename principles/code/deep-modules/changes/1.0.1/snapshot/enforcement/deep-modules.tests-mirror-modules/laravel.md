---
type: lookup-reference
title: deep-modules.tests-mirror-modules in Laravel
description: "A script comparing tests/Modules to app/Modules."
---

# deep-modules.tests-mirror-modules in Laravel

A script comparing tests/Modules to app/Modules.

```php
$orphans = [];
foreach (File::allFiles(base_path('tests/Modules')) as $t) {
    if (str_contains($t->getPathname(), '/Support/')) { continue; }   // module-scoped test scaffolding
    $src = str_replace(['tests/Modules', 'Test.php'], ['app/Modules', '.php'], $t->getPathname());
    if (! file_exists($src)) { $orphans[] = $t->getPathname(); }
}
expect($orphans)->toBeEmpty();
```
