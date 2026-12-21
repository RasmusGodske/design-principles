---
type: lookup-reference
title: deep-modules.readme-present in Laravel
description: "Walk app/Modules, including nested Modules folders."
---

# deep-modules.readme-present in Laravel

Walk app/Modules, including nested Modules folders.

```php
it('gives every module a README', function () {
    $dirs = collect(File::directories(app_path('Modules')));
    $missing = [];
    while ($dirs->isNotEmpty()) {
        $dir = $dirs->shift();
        if (! file_exists("$dir/README.md")) { $missing[] = $dir; }
        if (is_dir("$dir/Modules")) {
            $dirs = $dirs->merge(File::directories("$dir/Modules"));
        }
    }
    expect($missing)->toBeEmpty();
});
```
