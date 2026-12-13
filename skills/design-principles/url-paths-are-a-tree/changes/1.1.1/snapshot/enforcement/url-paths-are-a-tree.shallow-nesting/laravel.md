---
type: lookup-reference
title: 'url-paths-are-a-tree.shallow-nesting in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.shallow-nesting in Laravel

```php
foreach (Route::getRoutes() as $route) {
    preg_match_all('/\{(\w+)\??\}/', $route->uri(), $m);
    if (count($m[1]) > 1) {
        expect(collect($m[1])->skip(1)->every(fn ($p) => str_starts_with($p, 'scoped_')))->toBeTrue($route->uri());
    }
}
```
