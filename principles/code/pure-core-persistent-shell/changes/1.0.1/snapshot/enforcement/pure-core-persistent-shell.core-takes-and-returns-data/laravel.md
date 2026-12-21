---
type: lookup-reference
title: pure-core-persistent-shell.core-takes-and-returns-data in Laravel
description: "The same PHPStan idea as for service signatures, scoped to the core namespace."
---

# pure-core-persistent-shell.core-takes-and-returns-data in Laravel

The same PHPStan idea as for service signatures, scoped to the core namespace.

```php
// getNodeType(): ClassMethod; in classes under ...\\Core\\
// fail when a parameter or return type is a subtype of Illuminate\\Database\\Eloquent\\Model, Builder or Collection<Model>
$model = new ObjectType(\Illuminate\Database\Eloquent\Model::class);
if ($model->isSuperTypeOf($scope->getFunctionType($param->type, false, false))->yes()) { /* report */ }
```
