---
type: how-to-guide
title: testing.every-subject-tested — Laravel sketch
description: How a check for testing.every-subject-tested can be shaped with Laravel tooling.
---

# testing.every-subject-tested — Laravel sketch

A suggestion for the shape of the check, not an implementation.

Walk the route table, map each controller action to its mirrored test path, and fail on a missing file.

```php
it('every route controller has a test file', function () {
    foreach (Route::getRoutes() as $route) {
        $class = $route->getControllerClass();
        if (! $class || ! str_starts_with($class, 'App\\')) continue;
        $test = base_path('tests/'.str_replace(['App\\', '\\'], ['App/', '/'], $class).'Test.php');
        expect(file_exists($test))->toBeTrue("untested subject: {$class}");
    }
});
```
