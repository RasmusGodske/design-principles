---
type: binding-rule
title: retire-dont-erase.retire-instead-of-drop — Python
description: A sketch of the check for retire-dont-erase.retire-instead-of-drop in Python; adapt names and paths to the project.
---

# retire-dont-erase.retire-instead-of-drop — Python

```python
# a script run in CI over alembic/versions
import pathlib, re
bad = [p.name for p in pathlib.Path("alembic/versions").glob("*.py")
       if re.search(r"op\.drop_(column|table)\(", p.read_text()) and "retired_" not in p.read_text()]
assert not bad, bad
```