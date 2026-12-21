---
type: lookup-reference
title: 'url-paths-are-a-tree.uniform-middleware-per-prefix in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.uniform-middleware-per-prefix in Laravel

A feature test over the registered routes.

```php
it('gives each prefix one middleware set', function () {
    foreach (Route::getRoutes() as $route) {
        foreach (config('junctions') as $prefix => $expected) {
            if (str_starts_with($route->uri(), $prefix)) {
                expect($route->gatherMiddleware())->toEqualCanonicalizing($expected);
            }
        }
    }
});
```
