---
type: binding-rule
title: config-and-record.authorable-without-database — Laravel
description: A sketch of the check for config-and-record.authorable-without-database in Laravel; adapt names and paths to the project.
---

# config-and-record.authorable-without-database — Laravel

A plain unit test that deliberately does not boot the application, so any database access fails loudly.

```php
// tests/Authoring/ReportTemplateGraphTest.php  (extends PHPUnit\Framework\TestCase, not the app TestCase)
it('builds and validates a report template graph without a database', function () {
    $graph = ReportTemplateGraph::of(
        ReportTemplate::named('quarterly-summary', groupBy: 'region', columns: ['net-revenue', 'order-count']),
        Column::named('net-revenue'),
        Column::named('order-count'),
        Column::named('region'),
    );

    expect($graph->validate())->toBeEmpty();   // every reference resolves by key
});
```

In `tests/Pest.php`, bind only the framework-booting `TestCase` to feature folders (`pest()->extend(Tests\TestCase::class)->in('Feature')`) and leave `tests/Authoring` unbound.