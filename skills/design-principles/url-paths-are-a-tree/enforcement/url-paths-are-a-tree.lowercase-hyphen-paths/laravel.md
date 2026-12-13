---
type: lookup-reference
title: 'url-paths-are-a-tree.lowercase-hyphen-paths in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.lowercase-hyphen-paths in Laravel

```php
foreach (Route::getRoutes() as $route) {
    foreach (explode('/', $route->uri()) as $part) {
        if ($part !== '' && !str_starts_with($part, '{')) {
            expect($part)->toMatch('/^[a-z0-9]+(-[a-z0-9]+)*$/');
        }
    }
}
```
