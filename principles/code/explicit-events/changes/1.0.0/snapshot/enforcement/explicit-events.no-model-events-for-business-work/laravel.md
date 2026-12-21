---
type: how-to-guide
title: explicit-events.no-model-events-for-business-work — Laravel sketch
description: How a check for explicit-events.no-model-events-for-business-work can be shaped with Laravel tooling.
---

# explicit-events.no-model-events-for-business-work — Laravel sketch

A suggestion for the shape of the check, not an implementation.

A test over the source tree (the paths and the allowed list are the project's own).

```php
it('business code registers no model observers', function () {
    foreach (Finder::create()->files()->name('*.php')->in(app_path()) as $file) {
        $code = $file->getContents();
        expect(str_contains($code, '::observe(') || str_contains($code, '#[ObservedBy'))
            ->toBeFalse("observer in {$file->getRelativePathname()}");
    }
});
```

`creating`, `saved` and similar hooks on a model need the same grep, with the guard and derived-column cases on an allow list.
