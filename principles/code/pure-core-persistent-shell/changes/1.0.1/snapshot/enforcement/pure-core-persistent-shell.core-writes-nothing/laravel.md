---
type: lookup-reference
title: pure-core-persistent-shell.core-writes-nothing in Laravel
description: "Pest architecture test over the cores’ namespace, assuming cores live in one folder or implement a marker interface."
---

# pure-core-persistent-shell.core-writes-nothing in Laravel

Pest architecture test over the cores’ namespace, assuming cores live in one folder or implement a marker interface.

```php
arch('cores are pure')
    ->expect('App\\Modules\\*\\Core')   // or ->expect(fn: classes implementing PureCore) per module
    ->not->toUse([
        'Illuminate\\Support\\Facades\\DB', 'Illuminate\\Support\\Facades\\Queue', 'Illuminate\\Support\\Facades\\Event',
        'Illuminate\\Support\\Facades\\Mail', 'Illuminate\\Support\\Facades\\Storage', 'Illuminate\\Support\\Facades\\Http',
        'Illuminate\\Database\\Eloquent\\Model',
    ]);
```

Loop over module namespaces if your Pest version does not take a wildcard; add Carbon::now and random helpers to the list when time and randomness are inputs.
