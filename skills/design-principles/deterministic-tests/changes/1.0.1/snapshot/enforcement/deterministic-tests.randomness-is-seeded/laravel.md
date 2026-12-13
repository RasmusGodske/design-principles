---
type: how-to-guide
title: deterministic-tests.randomness-is-seeded — Laravel sketch
description: How a check for deterministic-tests.randomness-is-seeded can be shaped with Laravel tooling.
---

# deterministic-tests.randomness-is-seeded — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
// in setUp()
fake()->seed(crc32(static::class.'::'.$this->name()));
```

```php
arch('no unseedable randomness')
    ->expect(['random_int', 'rand', 'mt_rand', 'shuffle'])
    ->not->toBeUsed();   // Collection::random() / Arr::random() need a grep: they are method calls
```
