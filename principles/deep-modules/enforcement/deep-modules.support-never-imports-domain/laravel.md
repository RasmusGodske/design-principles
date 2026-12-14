---
type: lookup-reference
title: deep-modules.support-never-imports-domain in Laravel
description: "Pest architecture test; the domain list comes from the modules root."
---

# deep-modules.support-never-imports-domain in Laravel

Pest architecture test; the domain list comes from the modules root.

```php
arch('support knows no domain')
    ->expect('App\\Modules\\Support')
    ->not->toUse(domainNamespaces());   // every App\\Modules\\X except Support
```
