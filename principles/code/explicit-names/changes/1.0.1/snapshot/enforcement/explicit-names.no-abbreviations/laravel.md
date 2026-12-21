---
type: binding-rule
title: explicit-names.no-abbreviations — Laravel
description: A sketch of the check for explicit-names.no-abbreviations in Laravel; adapt names and paths to the project.
---

# explicit-names.no-abbreviations — Laravel

```php
// PHPStan rule on Variable, Param and Property name nodes
private const DENIED = ['emp', 'tx', 'cfg', 'amt', 'usr', 'svc', 'repo', 'mgr'];

foreach (preg_split('/(?=[A-Z])|_/', $name) as $word) {
    if (in_array(strtolower($word), self::DENIED, true)) {
        return [RuleErrorBuilder::message("\${$name}: spell out '{$word}'.")->identifier('naming.abbreviation')->build()];
    }
}
```