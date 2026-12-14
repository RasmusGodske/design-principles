---
type: lookup-reference
title: detachable-domain.services-speak-data in Laravel
description: "A PHPStan rule on class methods in the public services namespace."
---

# detachable-domain.services-speak-data in Laravel

A PHPStan rule on class methods in the public services namespace.

```php
// getNodeType(): PhpParser\Node\Stmt\ClassMethod
public function processNode(Node $node, Scope $scope): array
{
    if (! $scope->isInClass() || ! str_contains($scope->getClassReflection()->getName(), '\\Public\\Services\\') || ! $node->isPublic()) { return []; }
    $model = new ObjectType(\Illuminate\Database\Eloquent\Model::class);
    $types = array_map(fn ($p) => $scope->getFunctionType($p->type, false, false), $node->params);
    $types[] = $scope->getFunctionType($node->returnType, false, false);
    foreach ($types as $t) {
        if ($model->isSuperTypeOf($t)->yes()) { return [RuleErrorBuilder::message('A public service speaks data classes, not models.')->build()]; }
    }
    return [];
}
```

Generic collection element types need the PHPDoc return type; extend the rule to read it if the project documents them there.
