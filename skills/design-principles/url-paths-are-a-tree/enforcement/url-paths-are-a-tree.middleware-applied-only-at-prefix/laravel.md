---
type: lookup-reference
title: 'url-paths-are-a-tree.middleware-applied-only-at-prefix in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# url-paths-are-a-tree.middleware-applied-only-at-prefix in Laravel

```php
it('applies middleware only in the group barrel', function () {
    $hits = grep('/->middleware\(|Route::prefix\(|Route::middleware\(/', base_path('app'), base_path('routes'),
        except: ['routes/groups.php']);
    expect($hits)->toBeEmpty();
});
```
