---
type: how-to-guide
title: deterministic-tests.controls-in-base-class — Laravel sketch
description: How a check for deterministic-tests.controls-in-base-class can be shaped with Laravel tooling.
---

# deterministic-tests.controls-in-base-class — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
arch('every test case gets the controls')
    ->expect('Tests')
    ->classes()
    ->toExtend(Tests\TestCase::class)   // TestCase uses the ControlsInputs trait
    ->ignoring(['Tests\\TestCase']);
```

For Pest files that use `uses(...)`, check the `uses` declaration in `tests/Pest.php` covers every directory.
