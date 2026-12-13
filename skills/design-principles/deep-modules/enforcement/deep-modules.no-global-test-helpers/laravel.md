---
type: lookup-reference
title: deep-modules.no-global-test-helpers in Laravel
description: "Pest test over the tests directory."
---

# deep-modules.no-global-test-helpers in Laravel

Pest test over the tests directory.

```php
expect(collect(['Helpers', 'Support', 'Common'])->filter(fn ($d) => is_dir(base_path("tests/$d")))->all())->toBeEmpty();
```
