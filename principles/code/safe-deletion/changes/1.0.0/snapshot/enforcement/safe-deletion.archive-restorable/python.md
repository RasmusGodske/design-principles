---
type: binding-rule
title: safe-deletion.archive-restorable — Python
description: A sketch of the check for safe-deletion.archive-restorable in Python; adapt names and paths to the project.
---

# safe-deletion.archive-restorable — Python

```python
def test_user_can_restore_archived_product(session, user):
    product = make_product(session, archived=True)
    restore_product(session, product.id, actor=user)
    assert product.id in [p.id for p in list_products(session)]
```