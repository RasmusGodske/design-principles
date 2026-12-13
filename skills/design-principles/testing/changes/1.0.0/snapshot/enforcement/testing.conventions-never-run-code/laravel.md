---
type: how-to-guide
title: testing.conventions-never-run-code — Laravel sketch
description: How a check for testing.conventions-never-run-code can be shaped with Laravel tooling.
---

# testing.conventions-never-run-code — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
// tests/Conventions/ArchTest.php
arch('conventions tests do not boot the application')
    ->expect('Tests\\Conventions')
    ->not->toExtend(Tests\TestCase::class);
```
