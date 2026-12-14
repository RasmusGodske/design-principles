---
type: lookup-reference
title: 'every-action-through-a-service.action-services-use-entity-services in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.action-services-use-entity-services in Laravel

```php
arch('action services use entity services')
    ->expect('App\Services\Actions')
    ->not->toUse([
        'Illuminate\Database\Eloquent\Model',
        'Illuminate\Support\Facades\DB',
    ]);
```
