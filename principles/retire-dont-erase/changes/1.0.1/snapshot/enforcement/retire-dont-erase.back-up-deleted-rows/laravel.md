---
type: binding-rule
title: retire-dont-erase.back-up-deleted-rows — Laravel
description: A sketch of the check for retire-dont-erase.back-up-deleted-rows in Laravel; adapt names and paths to the project.
---

# retire-dont-erase.back-up-deleted-rows — Laravel

```php
it('backs up rows before deleting them', function () {
    $offenders = collect(File::files(database_path('migrations')))
        ->filter(fn ($f) => preg_match('/DB::table\([^)]*\)(->where[^;]*)?->delete\(/s', $f->getContents()))
        ->reject(fn ($f) => str_contains($f->getContents(), 'migration_backup_'))
        ->map->getFilename();

    expect($offenders->all())->toBeEmpty();
});
```