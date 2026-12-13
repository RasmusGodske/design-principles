---
type: binding-rule
title: safe-deletion.archive-when-history-refers — Laravel
description: A sketch of the check for safe-deletion.archive-when-history-refers in Laravel; adapt names and paths to the project.
---

# safe-deletion.archive-when-history-refers — Laravel

```php
it('archives a product that invoices refer to', function () {
    $product = Product::factory()->create();
    $invoice = Invoice::factory()->withLine($product)->create();

    app(RemoveProduct::class)($product, actor: $user, reason: 'no longer sold');

    expect($product->fresh()->archived_at)->not->toBeNull();
    expect($invoice->lines->first()->productName())->toBe($product->name);   // still resolves
});
```