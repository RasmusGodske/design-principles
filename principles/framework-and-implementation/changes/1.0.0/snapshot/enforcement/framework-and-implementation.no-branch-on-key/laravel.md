---
type: lookup-reference
title: framework-and-implementation.no-branch-on-key in Laravel
description: "A PHPStan rule, or a coarse script, over the framework namespace."
---

# framework-and-implementation.no-branch-on-key in Laravel

A PHPStan rule, or a coarse script, over the framework namespace.

```php
// PHPStan: getNodeType() => PhpParser\Node\Expr\BinaryOp\Identical (and Equal, Match_, Switch_)
// fail when either side's type is the implementation-key value object, or the string is one of the minted keys,
// and the file is under App\\Framework\\...  (implementations are not scanned)
```
