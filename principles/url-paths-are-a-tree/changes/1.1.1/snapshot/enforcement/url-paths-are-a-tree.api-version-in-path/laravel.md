---
type: lookup-reference
title: 'url-paths-are-a-tree.api-version-in-path in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.api-version-in-path in Laravel

```php
foreach (Route::getRoutes() as $route) {
    if (str_starts_with($route->uri(), 'api/')) {
        expect($route->uri())->toMatch('#^api/v\d+/#');
    }
}
```
