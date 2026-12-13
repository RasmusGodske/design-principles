---
type: lookup-reference
title: deep-modules.no-junk-drawers in Laravel
description: "Pest test over app/."
---

# deep-modules.no-junk-drawers in Laravel

Pest test over app/.

```php
it('has no junk-drawer folders', function () {
    $bad = collect(iterator_to_array(Finder::create()->directories()->in(app_path()), false))   // Symfony Finder, recursive
        ->filter(fn ($d) => in_array(strtolower($d->getFilename()), ['helpers', 'util', 'utils', 'common', 'shared', 'misc']))
        ->map->getPathname();
    expect($bad->all())->toBeEmpty();
});
```
