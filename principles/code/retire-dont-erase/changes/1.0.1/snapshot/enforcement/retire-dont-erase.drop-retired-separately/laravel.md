---
type: binding-rule
title: retire-dont-erase.drop-retired-separately — Laravel
description: A sketch of the check for retire-dont-erase.drop-retired-separately in Laravel; adapt names and paths to the project.
---

# retire-dont-erase.drop-retired-separately — Laravel

```php
it('keeps retiring and dropping in separate migrations', function () {
    $mixed = collect(File::files(database_path('migrations')))
        ->filter(fn ($f) => preg_match('/rename(Column|Table)?\(.*retired_/s', $f->getContents())
                         && preg_match('/dropColumn\(|Schema::drop/', $f->getContents()))
        ->map->getFilename();

    expect($mixed->all())->toBeEmpty();
});
```