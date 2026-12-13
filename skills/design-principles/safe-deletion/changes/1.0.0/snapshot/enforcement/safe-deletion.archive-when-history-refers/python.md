---
type: binding-rule
title: safe-deletion.archive-when-history-refers — Python
description: A sketch of the check for safe-deletion.archive-when-history-refers in Python; adapt names and paths to the project.
---

# safe-deletion.archive-when-history-refers — Python

```python
def test_archives_product_with_invoices(session, user):
    product = make_product(session)
    invoice = make_invoice(session, lines=[product])
    remove_product(session, product.id, actor=user, reason="no longer sold")
    assert session.get(Product, product.id).archived_at is not None
    assert invoice.lines[0].product_name == product.name
```