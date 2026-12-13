---
type: lookup-reference
title: 'url-paths-are-a-tree.plural-rest-resources in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.plural-rest-resources in Laravel

Use `Route::resource`/`apiResource` for resources and have a route-list test fail on a hand-written resource path whose resource segment is singular (compare against a plural inflector such as `Str::plural`).

```php
expect(Str::plural($segment))->toBe($segment, $route->uri());
```
