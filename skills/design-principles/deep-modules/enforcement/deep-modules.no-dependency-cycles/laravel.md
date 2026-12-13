---
type: lookup-reference
title: deep-modules.no-dependency-cycles in Laravel
description: "A small script: collect module-to-module edges from use statements, then a depth-first search."
---

# deep-modules.no-dependency-cycles in Laravel

A small script: collect module-to-module edges from use statements, then a depth-first search.

```php
$edges = [];   // ['Billing' => ['Payment', 'Support'], ...] built from use statements
foreach ($edges as $from => $tos) { visit($from, [], $edges); }
function visit(string $m, array $path, array $edges): void {
    if (in_array($m, $path, true)) { throw new RuntimeException('cycle: '.implode(' -> ', [...$path, $m])); }
    foreach ($edges[$m] ?? [] as $next) { visit($next, [...$path, $m], $edges); }
}
```
