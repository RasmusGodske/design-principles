---
type: lookup-reference
title: 'data-view.one-data-view-per-view in Laravel'
description: 'A suggested shape for checking this rule in Laravel.'
---

# data-view.one-data-view-per-view in Laravel

A Pest test listing the classes in both namespaces.

```php
it('pairs every data view with its view shape', function () {
    $views  = classesIn('App\DataViews', suffix: 'DataView');
    $shapes = classesIn('App\Data\Views', suffix: 'View');
    expect(stripSuffix($views, 'DataView'))->toEqualCanonicalizing(stripSuffix($shapes, 'View'));
});
```
