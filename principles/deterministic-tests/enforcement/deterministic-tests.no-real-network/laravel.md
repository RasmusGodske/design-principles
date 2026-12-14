---
type: how-to-guide
title: deterministic-tests.no-real-network — Laravel sketch
description: How a check for deterministic-tests.no-real-network can be shaped with Laravel tooling.
---

# deterministic-tests.no-real-network — Laravel sketch

A suggestion for the shape of the check, not an implementation.

```php
// in setUp()
Http::preventStrayRequests();   // an unfaked request throws, naming the URL
```

Opting out is explicit: `Http::fake([...])` for one URL, or `Http::allowStrayRequests()` with a comment saying why.
