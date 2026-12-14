---
type: binding-rule
title: retire-dont-erase.back-up-before-rewrite — Laravel
description: A sketch of the check for retire-dont-erase.back-up-before-rewrite in Laravel; adapt names and paths to the project.
---

# retire-dont-erase.back-up-before-rewrite — Laravel

```php
it('backs up before rewriting', function () {
    $offenders = collect(File::files(database_path('migrations')))
        ->filter(fn ($f) => preg_match('/DB::table\(.*\)->(where.*)?->update\(|->update\(\[/s', $f->getContents()))
        ->reject(fn ($f) => str_contains($f->getContents(), 'migration_backup_'))
        ->map->getFilename();

    expect($offenders->all())->toBeEmpty();
});
```

The text match is a heuristic; the round-trip test of the rollback rule is the real proof.