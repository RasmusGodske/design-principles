---
type: how-to-guide
title: testing.path-mirrors-subject — Laravel sketch
description: How a check for testing.path-mirrors-subject can be shaped with Laravel tooling.
---

# testing.path-mirrors-subject — Laravel sketch

A suggestion for the shape of the check, not an implementation.

Pest architecture-style test over the filesystem; no framework boot needed.

```php
it('every mirrored test has its subject', function () {
    foreach (Finder::create()->files()->in(base_path('tests/App'))->name('*Test.php')->notPath('Support') as $test) {
        $subject = base_path('app/'.Str::beforeLast($test->getRelativePathname(), 'Test.php').'.php');
        expect(file_exists($subject))->toBeTrue("no subject for {$test->getRelativePathname()}");
    }
});
```
