---
type: binding-rule
title: safe-deletion.refuse-while-in-use — Laravel
description: A sketch of the check for safe-deletion.refuse-while-in-use in Laravel; adapt names and paths to the project.
---

# safe-deletion.refuse-while-in-use — Laravel

```php
it('refuses to remove a product a live discount rule names', function () {
    $product = Product::factory()->create();
    DiscountRule::factory()->active()->naming($product)->create();

    expect(fn () => app(RemoveProduct::class)($product))
        ->toThrow(CannotRemove::class);

    expect(Product::find($product->id))->not->toBeNull();
});
```