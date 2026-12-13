---
type: lookup-reference
title: 'data-view.data-views-reach-entities-through-on-behalf in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# data-view.data-views-reach-entities-through-on-behalf in Laravel

```php
arch('data views only ask on-behalf services')
    ->expect('App\DataViews')
    ->not->toUse([
        'Illuminate\Database\Eloquent\Model',
        'Illuminate\Support\Facades\DB',
        'App\Services\Base',
    ]);
```
