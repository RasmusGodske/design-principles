---
type: binding-rule
title: data-minimization.scrub-by-allowlist — Python
description: A sketch of the check for data-minimization.scrub-by-allowlist in Python; adapt names and paths to the project.
---

# data-minimization.scrub-by-allowlist — Python

```python
def test_scrubber_scrambles_unknown_fields():
    out = scrub({"id": 17, "brand_new_upstream_field": "Jane Doe"})
    assert out["id"] == 17
    assert out["brand_new_upstream_field"] != "Jane Doe"
```
