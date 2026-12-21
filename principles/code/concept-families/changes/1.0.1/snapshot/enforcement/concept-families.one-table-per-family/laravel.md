---
type: binding-rule
title: concept-families.one-table-per-family — Laravel
description: A sketch of the check for concept-families.one-table-per-family in Laravel; adapt names and paths to the project.
---

# concept-families.one-table-per-family — Laravel

```php
it('documents each family once, in its home README', function () {
    foreach (config('families.directories') as $dir) {          // e.g. app/Modules/Report/Export
        $readme = File::get(base_path("$dir/README.md"));

        expect(preg_match_all('/^\|\s*Member\s*\|/mi', $readme))->toBe(1, "$dir must have exactly one members table");
    }
});
```

Adding a family means adding its directory to the list, which is itself reviewed.