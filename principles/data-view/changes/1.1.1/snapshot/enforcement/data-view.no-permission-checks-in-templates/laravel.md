---
type: lookup-reference
title: 'data-view.no-permission-checks-in-templates in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# data-view.no-permission-checks-in-templates in Laravel

A script (a Pest test using the filesystem) over the template folder that fails on role and permission words.

```php
it('has no permission checks in templates', function () {
    $hits = collect(File::allFiles(resource_path('js/Pages')))
        ->filter(fn ($f) => preg_match('/\b(role|isAdmin|can\(|permission)/i', $f->getContents()));
    expect($hits)->toBeEmpty();
});
```
