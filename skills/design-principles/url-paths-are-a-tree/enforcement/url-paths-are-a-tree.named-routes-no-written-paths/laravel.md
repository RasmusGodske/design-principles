---
type: lookup-reference
title: 'url-paths-are-a-tree.named-routes-no-written-paths in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.named-routes-no-written-paths in Laravel

```php
foreach (Route::getRoutes() as $route) {
    expect($route->getName())->not->toBeNull($route->uri());
}
```

For the interface, see the TypeScript sketch.
