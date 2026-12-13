---
type: lookup-reference
title: 'every-action-through-a-service.authorization-never-checks-sign-in in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.authorization-never-checks-sign-in in Laravel

```php
arch('authorization services do not check sign-in')
    ->expect('App\Services')->classes->toHaveSuffix('AuthorizationService')
    ->not->toUse(['Illuminate\Support\Facades\Auth', 'auth']);
```
