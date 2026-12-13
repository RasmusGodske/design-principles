---
type: binding-rule
title: data-minimization.fixtures-scrubbed — Python
description: A sketch of the check for data-minimization.fixtures-scrubbed in Python; adapt names and paths to the project.
---

# data-minimization.fixtures-scrubbed — Python

```python
import pathlib, re

PATTERNS = {
    "email": re.compile(r"[\w.+-]+@(?!example\.(com|org|net))[\w-]+\.[a-z]{2,}"),
    "phone": re.compile(r"\+\d{8,}"),
}

def test_fixtures_hold_no_personal_data():
    hits = [f"{p} ({n})" for p in pathlib.Path("tests/fixtures").rglob("*")
            if p.is_file() for n, rx in PATTERNS.items() if rx.search(p.read_text(errors="ignore"))]
    assert not hits
```