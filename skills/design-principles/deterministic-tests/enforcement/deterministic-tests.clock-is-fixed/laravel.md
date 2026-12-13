---
type: how-to-guide
title: deterministic-tests.clock-is-fixed — Laravel sketch
description: How a check for deterministic-tests.clock-is-fixed can be shaped with Laravel tooling.
---

# deterministic-tests.clock-is-fixed — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
// tests/Concerns/ControlsInputs.php, called from setUp()
$this->travelTo(Carbon::parse('2030-01-16 12:00:00'));   // fixed weekday, mid-month, midday
```

Ban the uncontrolled readers with a Pest architecture expectation:

```php
arch('the system clock is read through now()')
    ->expect(['time', 'date', 'strtotime', 'DateTime', 'DateTimeImmutable'])
    ->not->toBeUsed();   // scope it to the code under test and to tests; adjust to taste
```
