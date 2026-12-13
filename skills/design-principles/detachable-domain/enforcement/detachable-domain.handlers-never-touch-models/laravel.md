---
type: lookup-reference
title: detachable-domain.handlers-never-touch-models in Laravel
description: "Pest architecture test over the entry-point namespaces."
---

# detachable-domain.handlers-never-touch-models in Laravel

Pest architecture test over the entry-point namespaces.

```php
foreach (domainPaths() as $ns) {
    arch("{$ns} entry points use no models")
        ->expect(["{$ns}\\Http", "{$ns}\\Console", "{$ns}\\Listeners"])
        ->not->toUse([\Illuminate\Database\Eloquent\Model::class, "{$ns}\\Models"]);
}
```

Route model binding type-hints a model in the controller; the project either accepts that one allowance explicitly or binds an identifier instead.
