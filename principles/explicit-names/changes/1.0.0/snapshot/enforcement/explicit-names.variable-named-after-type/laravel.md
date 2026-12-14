---
type: binding-rule
title: explicit-names.variable-named-after-type — Laravel
description: A sketch of the check for explicit-names.variable-named-after-type in Laravel; adapt names and paths to the project.
---

# explicit-names.variable-named-after-type — Laravel

Rector has renaming rules that propose names matching the type. Run them as a dry run and read the result, never auto-apply.

```php
// rector.php
use Rector\Config\RectorConfig;
use Rector\Naming\Rector\Assign\RenameVariableToMatchNewTypeRector;
use Rector\Naming\Rector\ClassMethod\RenameParamToMatchTypeRector;
use Rector\Naming\Rector\Class_\RenamePropertyToMatchTypeRector;

return RectorConfig::configure()
    ->withPaths([__DIR__.'/app'])
    ->withRules([
        RenamePropertyToMatchTypeRector::class,
        RenameParamToMatchTypeRector::class,
        RenameVariableToMatchNewTypeRector::class,
    ]);
// vendor/bin/rector process --dry-run
```

Check the class names against the installed Rector version. Names that carry a role in front of the type will be reported; those are the accepted exceptions.