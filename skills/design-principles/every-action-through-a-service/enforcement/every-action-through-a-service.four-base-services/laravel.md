---
type: lookup-reference
title: 'every-action-through-a-service.four-base-services in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.four-base-services in Laravel

```php
it('gives every entity its four base services', function () {
    foreach (entityNames() as $e) {
        foreach (['Query', 'Creation', 'Update', 'Deletion'] as $kind) {
            expect(class_exists("App\\Services\\{$e}\\{$e}{$kind}Service"))->toBeTrue("$e $kind");
        }
    }
});
```

`entityNames()` lists the stored-record classes. Append-only entities may be listed as exceptions with a reason.
