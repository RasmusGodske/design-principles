---
type: lookup-reference
title: 'data-view.data-views-do-not-nest in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# data-view.data-views-do-not-nest in Laravel

```php
arch('data views do not nest')
    ->expect('App\DataViews')
    ->not->toUse('App\DataViews')
    ->ignoring('App\DataViews\Frames');
```

The `ignoring` line stands for the shared frame builders, which are not data views.
