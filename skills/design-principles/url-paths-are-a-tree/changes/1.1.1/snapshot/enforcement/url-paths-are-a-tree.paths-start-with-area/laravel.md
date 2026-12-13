---
type: lookup-reference
title: 'url-paths-are-a-tree.paths-start-with-area in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.paths-start-with-area in Laravel

A feature test over the registered routes, with the area prefixes declared once in configuration.

```php
it('starts every path with a declared area', function () {
    foreach (Route::getRoutes() as $route) {
        $uri = $route->uri();
        expect($uri === '/' || Str::startsWith($uri, config('areas.prefixes')))->toBeTrue($uri);
    }
});
```
