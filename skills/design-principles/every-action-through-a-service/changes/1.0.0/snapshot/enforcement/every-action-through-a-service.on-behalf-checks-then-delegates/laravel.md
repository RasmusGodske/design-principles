---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-checks-then-delegates in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.on-behalf-checks-then-delegates in Laravel

```php
arch('on-behalf services check then delegate')
    ->expect('App\Services\OnBehalf')
    ->toOnlyUse([
        'App\Services\Base',
        'App\Services\Authorization',
        'App\Support\ActionCheck',
        'App\Services\Actions',
    ]);
```
