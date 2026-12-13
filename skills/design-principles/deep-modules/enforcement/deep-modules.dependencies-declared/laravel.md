---
type: lookup-reference
title: deep-modules.dependencies-declared in Laravel
description: "A framework-free script (reads directories and frontmatter, boots nothing) or a PHPStan rule over use statements."
---

# deep-modules.dependencies-declared in Laravel

A framework-free script (reads directories and frontmatter, boots nothing) or a PHPStan rule over use statements.

```php
// PHPStan rule: getNodeType() returns PhpParser\Node\Stmt\Use_
public function processNode(Node $node, Scope $scope): array
{
    $from = ModuleOf::file($scope->getFile());           // owning module of this file, nested-aware
    foreach ($node->uses as $use) {
        $to = ModuleOf::class($use->name->toString());
        if ($to !== null && $to !== $from && ! $this->declared($from, $to, $use->name->toString())) {
            return [RuleErrorBuilder::message("{$from} imports {$to} without declaring it in README.md")->build()];
        }
    }
    return [];
}
```
