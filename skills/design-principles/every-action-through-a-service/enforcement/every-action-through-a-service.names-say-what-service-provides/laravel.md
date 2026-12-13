---
type: lookup-reference
title: 'every-action-through-a-service.names-say-what-service-provides in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.names-say-what-service-provides in Laravel

```php
arch('no catch-all service names')
    ->expect('App\Services')
    ->classes->not->toHaveSuffix('Manager')
    ->and('App\Services')->classes->not->toHaveSuffix('Helper')
    ->and('App\Services')->classes->toHaveSuffix('Service');
```

A name that is only `<Entity>Service` is caught by a small test listing the classes against a regular expression requiring a verb-like word before the suffix.
