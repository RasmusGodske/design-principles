---
type: lookup-reference
title: deep-modules.reserved-root-only in Laravel
description: "Pest test with a closed list."
---

# deep-modules.reserved-root-only in Laravel

Pest test with a closed list.

```php
$allowed = ['README.md', 'Public', 'Services', 'Models', 'Data', 'Enums', 'Events', 'Exceptions',
    'Http', 'Console', 'Jobs', 'Listeners', 'Modules', 'WorkingAgreements'];
foreach (allModuleDirs() as $dir) {
    $extra = collect(scandir($dir))->reject(fn ($e) => in_array($e, ['.', '..', ...$allowed]))
        ->reject(fn ($e) => $e === basename($dir).'ServiceProvider.php');
    expect($extra->all())->toBeEmpty();
}
```
