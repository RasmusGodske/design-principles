---
type: how-to-guide
title: testing.roots-are-named — Laravel sketch
description: How a check for testing.roots-are-named can be shaped with Laravel tooling.
---

# testing.roots-are-named — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
it('the test tree has only declared top-level folders', function () {
    $allowed = ['App', 'Tooling', 'Packages', 'Interface', 'Conventions', 'Legacy'];
    $found = collect(Finder::create()->directories()->depth(0)->in(base_path('tests')))->map->getFilename();
    expect($found->diff($allowed)->all())->toBe([]);
});
```
