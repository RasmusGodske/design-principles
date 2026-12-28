---
type: lookup-reference
title: anything-can-be-rebuilt.nothing-else-is-needed in Kubernetes
description: The rehearsal is the check; what matters is that nothing is given to it that is not one of the three.
status: written
---

# anything-can-be-rebuilt.nothing-else-is-needed in Kubernetes

Tried with the small rehearsal, with a system that used a setting nobody had described.

## Approaches

### Let the rehearsal start with nothing

**When to pick it.** Always. It is the small rehearsal, with an eye on what it is given.

**Trade-offs.** It finds what stops something from coming up. A thing that is missing and that nothing waits for, such as an alarm, is not found this way.

**Sketch.**

```bash
# what the small rehearsal is given, and nothing else:
#   pointer-to-the-repository.yaml     where everything is described
#   first-key                          opens the store
# seen, with one system reading a setting that had been made by hand:
#
#   104s  FAILED: not everything came up
#   NAME      READY   STATUS
#   library   False   post build failed for ...: substitute from 'ConfigMap/made-by-hand' error:
#                     configmaps "made-by-hand" not found
```

## Pitfalls

- Pair it with the look for undescribed things on the running platform. That one finds what is there and not described, also what nothing waits for.
- A machine that is used again has things from last time: images, files, settings. Start from an empty one, or the rehearsal passes with their help.
