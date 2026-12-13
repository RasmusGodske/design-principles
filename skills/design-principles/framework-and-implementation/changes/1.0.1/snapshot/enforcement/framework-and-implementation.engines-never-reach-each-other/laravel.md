---
type: lookup-reference
title: framework-and-implementation.engines-never-reach-each-other in Laravel
description: "Pest architecture test over engine namespaces."
---

# framework-and-implementation.engines-never-reach-each-other in Laravel

Pest architecture test over engine namespaces.

```php
foreach (engineNamespaces() as $ns) {
    arch("{$ns} stands alone")->expect($ns)->not->toUse(array_diff(engineNamespaces(), [$ns]));
}
```

The migration module that bridges two engines lives outside both and is the only importer of their read and authoring surfaces.
