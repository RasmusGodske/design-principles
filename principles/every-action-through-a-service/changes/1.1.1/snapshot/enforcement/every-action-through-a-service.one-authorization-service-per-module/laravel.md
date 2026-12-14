---
type: lookup-reference
title: 'every-action-through-a-service.one-authorization-service-per-module in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.one-authorization-service-per-module in Laravel

```php
it('has one authorization service per module', function () {
    foreach (modules() as $m) {
        expect(glob(app_path("Modules/$m/Services/*AuthorizationService.php")))->toHaveCount(1, $m);
    }
});
```

A second check can fail on `Gate::define` and policy classes used for the same rules.
