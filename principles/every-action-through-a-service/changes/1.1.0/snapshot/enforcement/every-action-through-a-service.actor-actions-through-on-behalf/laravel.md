---
type: lookup-reference
title: 'every-action-through-a-service.actor-actions-through-on-behalf in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.actor-actions-through-on-behalf in Laravel

```php
arch('actor entry points use on-behalf services')
    ->expect(['App\Http\Controllers', 'App\Mcp\Tools'])
    ->not->toUse(['App\Services\Base', 'App\Services\Actions']);
```
