---
type: lookup-reference
title: 'every-action-through-a-service.checks-return-action-check in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# every-action-through-a-service.checks-return-action-check in Laravel

A PHPStan rule on `ClassMethod` nodes whose name starts with `may` or `can` inside the services namespace: report when the declared return type is not `ActionCheck` (or is `bool`).

```php
if (preg_match('/^(may|can)[A-Z]/', $node->name->toString()) && !$returnType->isSuperTypeOf(new ObjectType(ActionCheck::class))->yes()) { /* report */ }
```
