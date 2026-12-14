---
type: lookup-reference
title: framework-and-implementation.implementation-key-permanent in Laravel
description: "A Pest test against a committed snapshot of keys."
---

# framework-and-implementation.implementation-key-permanent in Laravel

A Pest test against a committed snapshot of keys.

```php
it('never loses or reuses a key', function () {
    $minted = json_decode(file_get_contents(base_path('tests/fixtures/implementation-keys.json')), true);   // key => class name
    $registry = app(ImplementationRegistry::class)->all();   // key => class name
    foreach ($minted as $key => $class) {
        expect($registry)->toHaveKey($key);
        expect($registry[$key])->toBe($class);   // a key never changes owner
    }
});
```

Adding a key is a new line in the fixture; the test only forbids removal and reassignment.
