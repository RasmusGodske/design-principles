---
type: lookup-reference
title: deep-modules.no-vague-names in Laravel
description: "Pest architecture test."
---

# deep-modules.no-vague-names in Laravel

Pest architecture test.

```php
foreach (['Manager', 'Helper', 'Util'] as $word) {
    arch("no *$word classes")->expect('App\\Modules')->not->toHaveSuffix($word);
}
```
