---
type: lookup-reference
title: 'url-paths-are-a-tree.no-middleware-opt-out in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.no-middleware-opt-out in Laravel

```php
it('never opts out of a group\'s middleware', function () {
    expect(grep('/withoutMiddleware\(/', app_path(), base_path('routes')))->toBeEmpty();
    foreach (Route::getRoutes() as $route) {
        expect($route->excludedMiddleware())->toBeEmpty($route->uri());
    }
});
```
