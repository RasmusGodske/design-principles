---
type: lookup-reference
title: 'acting-on-behalf.actor-passed-explicitly in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# acting-on-behalf.actor-passed-explicitly in Laravel

A Pest architecture test over the on-behalf namespace.

```php
arch('on-behalf services never read the current user')
    ->expect('App\Services\OnBehalf')
    ->not->toUse([
        'Illuminate\Support\Facades\Auth',
        'Illuminate\Support\Facades\Request',
        'auth', 'request', 'session',
    ]);
```
