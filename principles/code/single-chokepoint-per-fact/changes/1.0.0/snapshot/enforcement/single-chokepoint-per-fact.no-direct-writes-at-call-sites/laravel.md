---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-direct-writes-at-call-sites in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# single-chokepoint-per-fact.no-direct-writes-at-call-sites in Laravel

A PHPStan rule (or a Rector-style scan) for write calls on model types outside the owning service namespace.

```php
// Rule<MethodCall>: report ->save(), ->update(), ->delete(), ::create(), ::insert()
// when the callee type is a Model and the class is not in App\Services\*\Base
```

Stricter: a base model class whose models refuse to save unless the write started in their owning service, with a loud, named escape hatch for seeding and tests.
