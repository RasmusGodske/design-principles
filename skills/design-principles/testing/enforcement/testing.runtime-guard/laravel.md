---
type: how-to-guide
title: testing.runtime-guard — Laravel sketch
description: How a check for testing.runtime-guard can be shaped with Laravel tooling.
---

# testing.runtime-guard — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
// tests/TestCase.php, in setUp(): refuse the database unless the test is tagged for it
$groups = (new ReflectionMethod($this, $this->name()))->getAttributes(Group::class);
if (! collect($groups)->contains(fn ($a) => in_array($a->newInstance()->name(), ['database', 'full']))) {
    $this->app->bind('db', fn () => throw new LogicException(
        'This test touches the database: add #[Group(\'database\')] to it.'));
}
```

Back it with one test that expects the exception from an untagged test.
