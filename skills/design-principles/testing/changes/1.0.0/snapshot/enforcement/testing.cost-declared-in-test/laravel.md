---
type: how-to-guide
title: testing.cost-declared-in-test — Laravel sketch
description: How a check for testing.cost-declared-in-test can be shaped with Laravel tooling.
---

# testing.cost-declared-in-test — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
it('cost is not in the path', function () {
    $dirs = collect(Finder::create()->directories()->in(base_path('tests/App')))->map->getFilename()->map('strtolower');
    expect($dirs->intersect(['unit', 'integration', 'feature'])->all())->toBe([]);
});
```

Tags are PHPUnit `#[Group('database')]` attributes or Pest `->group('database')`; untagged means the cheapest tier.
