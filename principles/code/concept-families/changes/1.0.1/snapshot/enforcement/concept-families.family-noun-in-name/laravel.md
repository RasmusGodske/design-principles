---
type: binding-rule
title: concept-families.family-noun-in-name — Laravel
description: A sketch of the check for concept-families.family-noun-in-name in Laravel; adapt names and paths to the project.
---

# concept-families.family-noun-in-name — Laravel

```php
arch('export formats carry the family noun')
    ->expect('App\Modules\Report\Export')       // the family module's members
    ->classes->toHaveSuffix('Export');          // CsvExport, PdfExport, JsonExport
```

Add one such line per family; the list of families is itself kept in the family tables.