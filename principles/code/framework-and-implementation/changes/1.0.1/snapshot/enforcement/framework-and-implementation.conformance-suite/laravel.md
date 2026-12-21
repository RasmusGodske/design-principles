---
type: lookup-reference
title: framework-and-implementation.conformance-suite in Laravel
description: "A Pest dataset built from the registry."
---

# framework-and-implementation.conformance-suite in Laravel

A Pest dataset built from the registry.

```php
dataset('implementations', fn () => array_keys(app(ImplementationRegistry::class)->all()));

it('honours the contract', function (string $key) {
    $impl = app(ImplementationRegistry::class)->resolve($key);
    expect($impl->testConnection())->toBeInstanceOf(ConnectionResult::class);
    // ...one assertion block per contract method; no if/switch on $key
})->with('implementations');
```
