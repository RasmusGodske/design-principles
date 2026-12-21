---
type: binding-rule
title: data-minimization.audit-stores-references — Python
description: A sketch of the check for data-minimization.audit-stores-references in Python; adapt names and paths to the project.
---

# data-minimization.audit-stores-references — Python

```python
from sqlalchemy import inspect

PERSONAL = {"name", "first_name", "last_name", "email", "phone", "address"}
ALLOWED = {"audit_events.event_name"}

def test_history_tables_hold_references_not_personal_fields(engine):
    insp = inspect(engine)
    offenders = {
        f"{t}.{c['name']}"
        for t in insp.get_table_names() if any(w in t for w in ("audit", "history", "activity"))
        for c in insp.get_columns(t) if c["name"] in PERSONAL
    } - ALLOWED
    assert not offenders
```