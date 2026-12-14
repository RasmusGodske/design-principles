---
type: lookup-reference
title: 'every-action-through-a-service.scope-in-the-name in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.scope-in-the-name in Laravel

```php
foreach (classesIn('App\Services', 'AuthorizationService') as $class) {
    foreach ((new ReflectionClass($class))->getMethods(ReflectionMethod::IS_PUBLIC) as $m) {
        expect($m->name)->toMatch('/^may(Update|Create|View|Delete|[A-Z]\w+)(Any|This)[A-Z]\w*$/');
    }
}
```
