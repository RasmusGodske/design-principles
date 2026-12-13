---
type: how-to-guide
title: testing.legacy-only-shrinks — Laravel sketch
description: How a check for testing.legacy-only-shrinks can be shaped with Laravel tooling.
---

# testing.legacy-only-shrinks — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
it('the legacy branch only shrinks', function () {
    $ceiling = (int) file_get_contents(base_path('tests/Legacy/.ceiling'));
    $count = iterator_count(Finder::create()->files()->in(base_path('tests/Legacy'))->name('*Test.php'));
    expect($count)->toBeLessThanOrEqual($ceiling);
});
```
