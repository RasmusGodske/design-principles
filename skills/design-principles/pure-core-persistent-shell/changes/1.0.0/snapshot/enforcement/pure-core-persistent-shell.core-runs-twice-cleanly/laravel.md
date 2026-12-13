---
type: lookup-reference
title: pure-core-persistent-shell.core-runs-twice-cleanly in Laravel
description: "A Pest test comparing results and row counts."
---

# pure-core-persistent-shell.core-runs-twice-cleanly in Laravel

A Pest test comparing results and row counts.

```php
it('runs twice with no consequence', function () {
    $before = DB::table('invoices')->count();   // the tables the core could plausibly touch
    $a = app(PriceCalculator::class)->calculate(PriceInput::fixture());
    $b = app(PriceCalculator::class)->calculate(PriceInput::fixture());
    expect($b)->toEqual($a);
    expect(DB::table('invoices')->count())->toBe($before);
});
```
