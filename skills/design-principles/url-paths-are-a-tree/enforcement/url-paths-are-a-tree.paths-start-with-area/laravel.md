---
type: lookup-reference
title: 'url-paths-are-a-tree.paths-start-with-area in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.paths-start-with-area in Laravel

A feature test over the registered routes.

```php
it('starts every path with a declared area', function () {
    foreach (Route::getRoutes() as $route) {
        expect($route->uri())->toStartWith(...config('areas.prefixes'))
            // or be the root; use a plain check for the root('/');
    }
});
```
