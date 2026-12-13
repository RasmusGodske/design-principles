---
type: lookup-reference
title: 'url-paths-are-a-tree.no-mixed-levels in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.no-mixed-levels in Laravel

```php
$levels = [];
foreach (Route::getRoutes() as $route) {
    $parts = explode('/', $route->uri());
    foreach ($parts as $i => $part) {
        $prefix = implode('/', array_slice($parts, 0, $i));
        $kind = str_starts_with($part, '{') ? 'param' : ($part === 'create' ? 'create' : 'word');
        $levels[$prefix][$kind] = true;
    }
}
foreach ($levels as $prefix => $kinds) {
    expect(isset($kinds['param']) && isset($kinds['word']))->toBeFalse($prefix);
}
```
