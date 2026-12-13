---
type: how-to-guide
title: url-paths-are-a-tree.every-route-named — Laravel sketch
description: How a check for url-paths-are-a-tree.every-route-named can be shaped with Laravel tooling.
---

# url-paths-are-a-tree.every-route-named — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```sh
php artisan route:list --json | jq -e 'all(.[]; .name != null)'
```

Any router can list its routes; the check fails on an unnamed one.
