---
type: binding-rule
title: safe-deletion.archive-records-actor-time-reason — Laravel
description: A sketch of the check for safe-deletion.archive-records-actor-time-reason in Laravel; adapt names and paths to the project.
---

# safe-deletion.archive-records-actor-time-reason — Laravel

```php
it('stores who, when and why on every archivable table', function () {
    foreach (archivable_tables() as $table) {   // from a registry, or tables with archived_at
        expect(Schema::hasColumns($table, ['archived_at', 'archived_by', 'archive_reason']))
            ->toBeTrue("$table is missing archive columns");
    }
});
```

Pair it with the behavior test from the archive rule, asserting all three are filled after archiving.