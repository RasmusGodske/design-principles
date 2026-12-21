---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-lifecycle-hook-logic in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# single-chokepoint-per-fact.no-lifecycle-hook-logic in Laravel

An architecture test against observers and boot hooks, plus a text check on the models.

```php
arch('models have no lifecycle hooks')
    ->expect('App\Models')
    ->not->toHaveMethod('booted')
    ->not->toHaveMethod('boot');
arch('no observers')->expect('App\Observers')->toBeEmpty();
```

A grep of the models for `static::creating`, `::deleting` and `$dispatchesEvents` catches the rest.
