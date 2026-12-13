---
type: lookup-reference
title: 'url-paths-are-a-tree.get-only-reads in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.get-only-reads in Laravel

A PHPStan rule: for each controller method that is the target of a GET route, report calls to classes in the creation, update and deletion service namespaces. The route list gives the pairs.

```php
foreach (Route::getRoutes()->get('GET') as $route) {
    $handler = $route->getActionName();   // App\Http\Controllers\X@method
    // feed to the rule, or scan the method body for *CreationService / *UpdateService / *DeletionService
}
```
