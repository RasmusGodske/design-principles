---
type: lookup-reference
title: 'acting-on-behalf.shape-is-allowlist in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# acting-on-behalf.shape-is-allowlist in Laravel

A PHPStan custom rule: a `Rule` on `ClassMethod` nodes inside the on-behalf namespace. Read the declared return type from the scope, and report if it is, or contains, a subtype of the base model class.

```php
// processNode(Node $node, Scope $scope): array
$type = $scope->getFunctionType($node->returnType, false, false);
if ((new ObjectType(Model::class))->isSuperTypeOf($type)->yes()) {
    return [RuleErrorBuilder::message('Return a data shape, not the stored record.')->build()];
}
```
