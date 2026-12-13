---
type: lookup-reference
title: 'every-action-through-a-service.refusal-reasons-in-one-enum-per-module in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.refusal-reasons-in-one-enum-per-module in Laravel

```php
arch('refusal reasons are enums that carry a message')
    ->expect('App\Modules')
    ->classes->toImplement('App\Support\ActionCheck\RefusalReason')
    ->toBeEnums();
```

Plus a test that each module has exactly one such enum, and that no string literal reason key appears outside it.
