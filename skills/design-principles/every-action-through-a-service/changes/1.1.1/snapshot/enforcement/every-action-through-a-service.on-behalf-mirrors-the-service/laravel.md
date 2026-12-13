---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-mirrors-the-service in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.on-behalf-mirrors-the-service in Laravel

```php
it('mirrors each on-behalf service on one guarded service', function () {
    foreach (classesIn('App\Services\OnBehalf', 'OnBehalfService') as $class) {
        $guarded = str_replace(['OnBehalf', '\OnBehalf'], '', $class);
        expect(class_exists($guarded))->toBeTrue($class);
    }
});
```
