---
type: lookup-reference
title: 'data-view.no-actor-inspection in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# data-view.no-actor-inspection in Laravel

A PHPStan rule on data view classes: report any `PropertyFetch` or `MethodCall` whose subject is a variable of the actor type.

```php
// Rule<PropertyFetch|MethodCall> limited to App\DataViews
if ($scope->getType($node->var)->getObjectClassNames() === [Actor::class]) {
    return [RuleErrorBuilder::message('A data view only passes the actor on.')->build()];
}
```
