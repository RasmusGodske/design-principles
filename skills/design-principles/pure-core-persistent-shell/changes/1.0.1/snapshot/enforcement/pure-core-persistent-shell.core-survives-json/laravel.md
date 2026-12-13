---
type: lookup-reference
title: pure-core-persistent-shell.core-survives-json in Laravel
description: "A Pest test per core."
---

# pure-core-persistent-shell.core-survives-json in Laravel

A Pest test per core.

```php
it('gives the same result from a JSON round trip', function () {
    $input = PriceInput::fixture();
    $again = PriceInput::from(json_decode(json_encode($input), true));
    expect(app(PriceCalculator::class)->calculate($again))->toEqual(app(PriceCalculator::class)->calculate($input));
});
```
