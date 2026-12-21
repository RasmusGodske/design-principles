---
type: binding-rule
title: safe-deletion.soft-deleted-not-a-dependent — Laravel
description: A sketch of the check for safe-deletion.soft-deleted-not-a-dependent in Laravel; adapt names and paths to the project.
---

# safe-deletion.soft-deleted-not-a-dependent — Laravel

```php
it('ignores soft-deleted dependents', function () {
    $product = Product::factory()->create();
    DiscountRule::factory()->naming($product)->create()->delete();   // SoftDeletes

    app(RemoveProduct::class)($product);

    expect(Product::find($product->id))->toBeNull();
});
```