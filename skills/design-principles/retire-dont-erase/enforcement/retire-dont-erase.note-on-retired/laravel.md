---
type: binding-rule
title: retire-dont-erase.note-on-retired — Laravel
description: A sketch of the check for retire-dont-erase.note-on-retired in Laravel; adapt names and paths to the project.
---

# retire-dont-erase.note-on-retired — Laravel

```php
it('explains every retired and backup table', function () {
    $missing = collect(Schema::getTables())
        ->filter(fn ($t) => preg_match('/^(retired_|migration_backup_)/', $t['name']))
        ->filter(fn ($t) => blank($t['comment'] ?? null))
        ->pluck('name');

    expect($missing->all())->toBeEmpty();
});
```

Column comments need the same check through `Schema::getColumns($table)`.