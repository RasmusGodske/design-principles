---
type: binding-rule
title: data-minimization.audit-stores-references — Laravel
description: A sketch of the check for data-minimization.audit-stores-references in Laravel; adapt names and paths to the project.
---

# data-minimization.audit-stores-references — Laravel

A schema test over the tables that hold history.

```php
it('keeps personal fields out of history tables', function () {
    $personal = ['name', 'first_name', 'last_name', 'email', 'phone', 'address'];
    $allowed  = ['audit_events.event_name'];   // deliberate exceptions, each with a reason

    $offenders = collect(Schema::getTables())
        ->pluck('name')
        ->filter(fn ($t) => preg_match('/(audit|history|activity)/', $t))
        ->flatMap(fn ($t) => collect(Schema::getColumnListing($t))
            ->filter(fn ($c) => in_array($c, $personal, true))
            ->map(fn ($c) => "$t.$c"))
        ->reject(fn ($c) => in_array($c, $allowed, true));

    expect($offenders->all())->toBeEmpty();
});
```