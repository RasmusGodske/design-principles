---
type: binding-rule
title: retire-dont-erase.rollback-restores-data — Laravel
description: A sketch of the check for retire-dont-erase.rollback-restores-data in Laravel; adapt names and paths to the project.
---

# retire-dont-erase.rollback-restores-data — Laravel

```php
it('restores order statuses on rollback', function () {
    $this->artisan('migrate:rollback', ['--path' => 'database/migrations/2024_01_15_100000_normalize_order_status_spelling.php']);
    DB::table('orders')->insert(['id' => 1, 'status' => 'canceled']);

    $this->artisan('migrate', ['--path' => '...normalize_order_status_spelling.php']);
    expect(DB::table('orders')->value('status'))->toBe('cancelled');

    $this->artisan('migrate:rollback', ['--path' => '...normalize_order_status_spelling.php']);
    expect(DB::table('orders')->value('status'))->toBe('canceled');
});
```

Use a database-refreshing trait so the schema starts at the migration just before the one under test.