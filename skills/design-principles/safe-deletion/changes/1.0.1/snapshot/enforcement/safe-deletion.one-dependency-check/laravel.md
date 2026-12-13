---
type: binding-rule
title: safe-deletion.one-dependency-check — Laravel
description: A sketch of the check for safe-deletion.one-dependency-check in Laravel; adapt names and paths to the project.
---

# safe-deletion.one-dependency-check — Laravel

A small test that fails when a deletion call appears outside the removal services. It is a heuristic, so keep an allowlist for deliberate cases.

```php
it('removes products only through RemoveProduct', function () {
    $hits = collect(File::allFiles(app_path()))
        ->reject(fn ($f) => str_contains($f->getPathname(), 'Removal/'))
        ->filter(fn ($f) => preg_match('/Product::.*->(delete|forceDelete)\(|\$product->(delete|forceDelete)\(/', $f->getContents()))
        ->map->getRelativePathname();

    expect($hits->all())->toBeEmpty();
});
```

A PHPStan rule on `MethodCall` nodes named `delete` or `forceDelete` whose caller type is a model, allowed only in the removal namespace, is the stricter form.