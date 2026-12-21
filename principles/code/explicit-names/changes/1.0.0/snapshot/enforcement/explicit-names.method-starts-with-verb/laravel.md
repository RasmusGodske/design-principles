---
type: binding-rule
title: explicit-names.method-starts-with-verb — Laravel
description: A sketch of the check for explicit-names.method-starts-with-verb in Laravel; adapt names and paths to the project.
---

# explicit-names.method-starts-with-verb — Laravel

A custom PHPStan rule over `ClassMethod` nodes.

```php
final class MethodStartsWithVerbRule implements Rule
{
    private const VERBS = ['get', 'list', 'build', 'create', 'update', 'remove', 'is', 'has', 'may', 'can'];

    public function getNodeType(): string { return ClassMethod::class; }

    public function processNode(Node $node, Scope $scope): array
    {
        $name = $node->name->toString();
        if (str_starts_with($name, '__')) return [];            // magic methods
        $first = strtolower(preg_split('/(?=[A-Z])/', $name)[0]);
        return in_array($first, self::VERBS, true) ? [] :
            [RuleErrorBuilder::message("Method {$name}() should start with an action verb.")
                ->identifier('naming.methodVerb')->build()];
    }
}
```

Exempt framework hooks through a baseline or an ignore list, since the framework dictates some names.