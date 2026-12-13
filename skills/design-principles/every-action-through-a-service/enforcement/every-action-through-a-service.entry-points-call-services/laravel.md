---
type: lookup-reference
title: 'every-action-through-a-service.entry-points-call-services in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.entry-points-call-services in Laravel

```php
arch('entry points only call services')
    ->expect(['App\Http\Controllers', 'App\Jobs', 'App\Console\Commands', 'App\Listeners'])
    ->not->toUse([
        'Illuminate\Database\Eloquent\Model',
        'Illuminate\Support\Facades\DB',
    ]);
```
