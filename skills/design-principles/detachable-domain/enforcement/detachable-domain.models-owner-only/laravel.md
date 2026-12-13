---
type: lookup-reference
title: detachable-domain.models-owner-only in Laravel
description: "Pest architecture test per domain: models are used only inside the domain’s own services and models."
---

# detachable-domain.models-owner-only in Laravel

Pest architecture test per domain: models are used only inside the domain’s own services and models.

```php
foreach (domainPaths() as $ns) {
    arch("{$ns} models belong to its services")
        ->expect("{$ns}\\Models")
        ->toOnlyBeUsedIn(["{$ns}\\Services", "{$ns}\\Public\\Services", "{$ns}\\Models", ...otherModelNamespaces()]);   // last item: relations
}
```

Factories, seeders and observers inside the domain need adding to the allowance if the project has them.
