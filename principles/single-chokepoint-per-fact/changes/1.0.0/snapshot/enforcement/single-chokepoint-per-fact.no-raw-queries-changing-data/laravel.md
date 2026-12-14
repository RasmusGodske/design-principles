---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-raw-queries-changing-data in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# single-chokepoint-per-fact.no-raw-queries-changing-data in Laravel

A Pest test scanning source for raw write calls.

```php
it('changes data only through services', function () {
    $hits = grep('/DB::(statement|insert|update|delete)\(|->(?:whereRaw|updateRaw)\(/', app_path(),
        except: ['Services', 'Migrations']);
    expect($hits)->toBeEmpty();
});
```
