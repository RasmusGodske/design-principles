---
type: lookup-reference
title: deep-modules.public-surface-only in Laravel
description: "A Pest architecture test per module: its internal folders may be used only inside the module. Deptrac layers with a ruleset express the same."
---

# deep-modules.public-surface-only in Laravel

A Pest architecture test per module: its internal folders may be used only inside the module. Deptrac layers with a ruleset express the same.

```php
foreach (modulePaths() as $ns) {   // ['App\\Modules\\Billing', 'App\\Modules\\Billing\\Modules\\Calculation', ...]
    arch("{$ns} keeps its inside")
        ->expect(["{$ns}\\Services", "{$ns}\\Models", "{$ns}\\Data", "{$ns}\\Http", "{$ns}\\Jobs", "{$ns}\\Listeners"])
        ->toOnlyBeUsedIn($ns);
}
```

A child module’s namespace sits inside its parent’s, so this allowance alone lets a parent reach a child’s internals; add one more expectation per child that lists only the child’s own namespace.
