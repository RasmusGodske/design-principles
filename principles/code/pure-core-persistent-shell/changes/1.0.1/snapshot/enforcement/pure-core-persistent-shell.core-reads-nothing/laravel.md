---
type: lookup-reference
title: pure-core-persistent-shell.core-reads-nothing in Laravel
description: "A Pest test wraps the call in the query log."
---

# pure-core-persistent-shell.core-reads-nothing in Laravel

A Pest test wraps the call in the query log.

```php
it('issues no query', function () {
    DB::flushQueryLog();
    DB::enableQueryLog();
    $result = app(PriceCalculator::class)->calculate(PriceInput::fixture());   // hand-built data, no rows
    expect(DB::getQueryLog())->toBeEmpty();
});
```
