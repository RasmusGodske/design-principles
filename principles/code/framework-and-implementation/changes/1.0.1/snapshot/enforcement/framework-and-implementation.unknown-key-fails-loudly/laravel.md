---
type: lookup-reference
title: framework-and-implementation.unknown-key-fails-loudly in Laravel
description: "One Pest test on the registry."
---

# framework-and-implementation.unknown-key-fails-loudly in Laravel

One Pest test on the registry.

```php
it('fails on an unknown key', function () {
    expect(fn () => app(ImplementationRegistry::class)->resolve('no-such-key'))
        ->toThrow(UnknownImplementation::class);
});
```
