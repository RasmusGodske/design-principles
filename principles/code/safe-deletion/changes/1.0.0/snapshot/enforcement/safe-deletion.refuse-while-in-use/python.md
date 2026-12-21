---
type: binding-rule
title: safe-deletion.refuse-while-in-use — Python
description: A sketch of the check for safe-deletion.refuse-while-in-use in Python; adapt names and paths to the project.
---

# safe-deletion.refuse-while-in-use — Python

```python
def test_refuses_to_remove_product_named_by_live_rule(session):
    product = make_product(session)
    make_discount_rule(session, active=True, names=product)
    with pytest.raises(CannotRemove):
        remove_product(session, product.id)
    assert session.get(Product, product.id) is not None
```