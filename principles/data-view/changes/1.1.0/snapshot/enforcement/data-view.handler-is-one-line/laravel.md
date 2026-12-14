---
type: lookup-reference
title: 'data-view.handler-is-one-line in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# data-view.handler-is-one-line in Laravel

A PHPStan rule on controller methods (or a small PHP-Parser script): the body is a single `return` of a call to a data view, with no `if`, loop or second method call on a service.

```php
// Rule<ClassMethod> in App\Http\Controllers
if (count($node->stmts) !== 1 || !$node->stmts[0] instanceof Return_) {
    return [RuleErrorBuilder::message('Handler must only call one data view.')->build()];
}
```
