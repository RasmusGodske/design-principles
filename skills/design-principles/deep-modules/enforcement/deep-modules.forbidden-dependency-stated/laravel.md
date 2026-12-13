---
type: lookup-reference
title: deep-modules.forbidden-dependency-stated in Laravel
description: "The same frontmatter script as the declared-dependencies check."
---

# deep-modules.forbidden-dependency-stated in Laravel

The same frontmatter script as the declared-dependencies check.

```php
foreach (allModuleReadmes() as $readme) {
    $fm = frontmatter($readme);
    foreach ($fm['must_not_depend_on'] ?? [] as $entry) {
        expect($entry)->toHaveKeys(['paths', 'reason', 'instead']);
    }
    expect(array_intersect(flatten($fm['depends_on'] ?? []), flatten($fm['must_not_depend_on'] ?? [])))->toBeEmpty();
}
```
