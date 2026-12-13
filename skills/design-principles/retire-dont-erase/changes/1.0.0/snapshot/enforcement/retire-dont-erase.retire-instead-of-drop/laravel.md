---
type: binding-rule
title: retire-dont-erase.retire-instead-of-drop — Laravel
description: A sketch of the check for retire-dont-erase.retire-instead-of-drop in Laravel; adapt names and paths to the project.
---

# retire-dont-erase.retire-instead-of-drop — Laravel

A Pest test that reads migration sources; a PHPStan rule on `dropColumn`, `drop` and `dropIfExists` calls is the stricter form.

```php
it('retires instead of dropping', function () {
    $offenders = collect(File::files(database_path('migrations')))
        ->filter(fn ($f) => preg_match('/dropColumn\(|Schema::drop(IfExists)?\(/', $f->getContents()))
        ->reject(fn ($f) => preg_match('/retired_/', $f->getContents()))   // drops of retired_ things only
        ->map->getFilename();

    expect($offenders->all())->toBeEmpty();
});
```

Existing migrations are baselined: list the files that predate the rule and exclude them.