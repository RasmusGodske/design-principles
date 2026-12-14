---
type: lookup-reference
title: deep-modules.support-under-support in Laravel
description: "Pest test over the directory listing."
---

# deep-modules.support-under-support in Laravel

Pest test over the directory listing.

```php
expect(array_map('basename', File::directories(app_path('Modules/Support/Modules'))))
    ->toEqualCanonicalizing(['Runtime', 'Testing', 'Development']);   // or a subset: a group may not exist yet
```
