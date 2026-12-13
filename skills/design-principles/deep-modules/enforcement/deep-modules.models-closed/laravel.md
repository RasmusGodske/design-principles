---
type: lookup-reference
title: deep-modules.models-closed in Laravel
description: "Pest architecture test per module, with a baseline of existing violations that only shrinks."
---

# deep-modules.models-closed in Laravel

Pest architecture test per module, with a baseline of existing violations that only shrinks.

```php
foreach (modulePaths() as $ns) {
    arch("{$ns} models stay inside")
        ->expect("{$ns}\\Models")
        ->toOnlyBeUsedIn([$ns, ...allModelNamespaces()])   // other modules' Models folders: relations
        ->ignoring(baseline("models-closed"));
}
```

Factories, traits and every class other than a model are not covered by the relation exception, so the allowance lists model namespaces only.
