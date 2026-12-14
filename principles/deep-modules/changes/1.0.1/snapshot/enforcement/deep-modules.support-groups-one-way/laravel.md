---
type: lookup-reference
title: deep-modules.support-groups-one-way in Laravel
description: "Pest architecture test."
---

# deep-modules.support-groups-one-way in Laravel

Pest architecture test.

```php
arch('runtime support is self-sufficient')
    ->expect('App\\Modules\\Support\\Modules\\Runtime')
    ->not->toUse(['App\\Modules\\Support\\Modules\\Testing', 'App\\Modules\\Support\\Modules\\Development']);
```
