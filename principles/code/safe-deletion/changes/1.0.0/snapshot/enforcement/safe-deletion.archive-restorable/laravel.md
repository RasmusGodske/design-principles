---
type: binding-rule
title: safe-deletion.archive-restorable — Laravel
description: A sketch of the check for safe-deletion.archive-restorable in Laravel; adapt names and paths to the project.
---

# safe-deletion.archive-restorable — Laravel

```php
it('lets a user restore an archived product', function () {
    $product = Product::factory()->archived()->create();

    app(RestoreProduct::class)($product, actor: $user);

    expect(Product::query()->listed()->pluck('id'))->toContain($product->id);
});
```