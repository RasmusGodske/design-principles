---
type: lookup-reference
title: deep-modules.modules-root-only in Laravel
description: "A small Pest test over the file system."
---

# deep-modules.modules-root-only in Laravel

A small Pest test over the file system.

```php
it('keeps every module under app/Modules', function () {
    $loose = collect(File::allFiles(app_path()))
        ->filter(fn ($f) => $f->getFilename() === 'README.md')
        ->filter(fn ($f) => is_dir($f->getPath().'/Public'))
        ->filter(fn ($f) => ! str_starts_with($f->getPath(), app_path('Modules')));
    expect($loose->map->getPath()->all())->toBeEmpty();
});
```
