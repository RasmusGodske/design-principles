---
type: lookup-reference
title: 'every-action-through-a-service.base-services-do-not-authorize in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.base-services-do-not-authorize in Laravel

```php
arch('base services do not ask who may act')
    ->expect('App\Services\Base')
    ->not->toUse(['App\Services\Authorization', 'Illuminate\Support\Facades\Gate']);
```
