---
type: binding-rule
title: explicit-names.boolean-prefix — Laravel
description: A sketch of the check for explicit-names.boolean-prefix in Laravel; adapt names and paths to the project.
---

# explicit-names.boolean-prefix — Laravel

```php
// A PHPStan rule on ClassMethod nodes with a bool return type
public function processNode(Node $node, Scope $scope): array
{
    $returnsBool = $node->returnType instanceof Identifier && $node->returnType->name === 'bool';
    if (! $returnsBool || preg_match('/^(is|has|may|can)[A-Z]/', $node->name->toString())) return [];

    return [RuleErrorBuilder::message("Boolean method {$node->name}() should start with is, has, may or can.")
        ->identifier('naming.booleanPrefix')->build()];
}
```