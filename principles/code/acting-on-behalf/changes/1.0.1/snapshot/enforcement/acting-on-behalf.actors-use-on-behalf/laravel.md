---
type: lookup-reference
title: 'acting-on-behalf.actors-use-on-behalf in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# acting-on-behalf.actors-use-on-behalf in Laravel

An architecture test (or a PHPArkitect / Deptrac layer rule) between the entry-point layer and the base services.

```php
arch('entry points reach the domain through on-behalf services')
    ->expect('App\Http\Controllers')
    ->not->toUse('App\Services\Base');
```

Jobs and commands that are deliberately not controlled or audited go in a named exception, with the reason beside it.
