---
type: binding-rule
title: retire-dont-erase.rollback-guards-later-changes — Laravel
description: A sketch of the check for retire-dont-erase.rollback-guards-later-changes in Laravel; adapt names and paths to the project.
---

# retire-dont-erase.rollback-guards-later-changes — Laravel

```php
it('does not overwrite a row changed after the migration', function () {
    // migrate, then change one row to a third value
    DB::table('orders')->where('id', 1)->update(['status' => 'refunded']);

    $this->artisan('migrate:rollback', [...]);

    expect(DB::table('orders')->where('id', 1)->value('status'))->toBe('refunded');
    // and the migration's down() has logged or thrown a report naming order 1
});
```