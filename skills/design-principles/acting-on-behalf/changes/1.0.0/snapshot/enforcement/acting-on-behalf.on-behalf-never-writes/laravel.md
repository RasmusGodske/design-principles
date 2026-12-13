---
type: lookup-reference
title: 'acting-on-behalf.on-behalf-never-writes in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# acting-on-behalf.on-behalf-never-writes in Laravel

```php
arch('on-behalf services only delegate')
    ->expect('App\Services\OnBehalf')
    ->not->toUse([
        'Illuminate\Database\Eloquent\Model',
        'Illuminate\Support\Facades\DB',
        'Illuminate\Support\Facades\Mail',
        'Illuminate\Support\Facades\Http',
    ]);
```
