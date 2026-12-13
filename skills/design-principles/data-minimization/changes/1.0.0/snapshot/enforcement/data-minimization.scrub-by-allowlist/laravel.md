---
type: binding-rule
title: data-minimization.scrub-by-allowlist — Laravel
description: A sketch of the check for data-minimization.scrub-by-allowlist in Laravel; adapt names and paths to the project.
---

# data-minimization.scrub-by-allowlist — Laravel

```php
it('scrambles a field it has never seen', function () {
    $recorded = FixtureScrubber::scrub([
        'id' => 17,                      // on the allowlist
        'brand_new_upstream_field' => 'Jane Doe',
    ]);

    expect($recorded['id'])->toBe(17)
        ->and($recorded['brand_new_upstream_field'])->not->toBe('Jane Doe');
});
```

Run the same test against every scrubbing and filtering mechanism (fixture recorder, log processor, webhook trimmer).