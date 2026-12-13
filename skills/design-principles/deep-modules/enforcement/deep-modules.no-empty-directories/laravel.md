---
type: lookup-reference
title: deep-modules.no-empty-directories in Laravel
description: "One line in CI."
---

# deep-modules.no-empty-directories in Laravel

One line in CI.

```php
test -z "$(find app -type d -empty)" || { find app -type d -empty; exit 1; }
```

Git does not track empty directories, so this mostly catches them locally; placeholder files such as .gitkeep defeat it and are themselves the smell.
