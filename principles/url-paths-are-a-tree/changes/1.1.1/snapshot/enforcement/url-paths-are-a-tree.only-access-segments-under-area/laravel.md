---
type: lookup-reference
title: 'url-paths-are-a-tree.only-access-segments-under-area in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.only-access-segments-under-area in Laravel

A feature test over the route list with the access segments declared once.

```php
$segments = ['auth', 'members', 'admin'];
foreach (Route::getRoutes() as $route) {
    $parts = explode('/', trim($route->uri(), '/'));
    $second = $parts[0] === 'mobile' ? ($parts[1] ?? null) : $parts[0];
    expect($second === null || in_array($second, $segments, true) || $route->uri() === '/')->toBeTrue($route->uri());
}
```

Truly public content at the area root is added as an explicit exception list.
