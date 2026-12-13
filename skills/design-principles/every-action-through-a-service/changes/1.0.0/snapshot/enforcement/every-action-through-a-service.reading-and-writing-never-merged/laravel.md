---
type: lookup-reference
title: 'every-action-through-a-service.reading-and-writing-never-merged in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.reading-and-writing-never-merged in Laravel

```php
arch('query services never write')
    ->expect('App\Services')->classes->toHaveSuffix('QueryService')
    ->not->toUse([
        'Illuminate\Support\Facades\Mail',
    ])
    ->not->toUseTraits('App\Support\WritesRecords');
```

A PHPStan rule on `QueryService` classes that reports `save`, `create`, `update`, `delete` and calls into creation, update and deletion services is the stronger form.
