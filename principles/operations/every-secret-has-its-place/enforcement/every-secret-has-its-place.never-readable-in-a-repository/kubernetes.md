---
type: lookup-reference
title: every-secret-has-its-place.never-readable-in-a-repository in Kubernetes
description: Render what the repository leads to and fail on every secret with a value that is not scrambled.
status: written
---

# every-secret-has-its-place.never-readable-in-a-repository in Kubernetes

Tried on small files, with values scrambled by SOPS, and with a secret that a tool makes from a line of settings.

## Approaches

### Look at what is applied, not at what is written

**When to pick it.** Always, beside a scanner that looks for things that look like secrets. The scanner knows the shapes of known keys. This check knows that a secret must not have a value at all, whatever it looks like.

**Trade-offs.** It sees only objects of the kind `Secret`. A password in an ordinary setting is for the scanner.

**Sketch.**

```python
# kubectl kustomize clusters/library | python no-readable-values.py
import sys, yaml

bad = 0
for thing in filter(None, yaml.safe_load_all(sys.stdin)):
    if thing.get("kind") != "Secret":
        continue
    values = {**(thing.get("data") or {}), **(thing.get("stringData") or {})}
    readable = [name for name, value in values.items() if not str(value).startswith("ENC[")]
    if readable:
        print(f"the secret {thing['metadata']['name']} has readable values: {', '.join(readable)}")
        bad = 1
sys.exit(bad)
```

## Pitfalls

- `data:` in a `Secret` is only encoded. It looks scrambled, and anybody can read it.
- A secret can come from a line of ordinary settings (`secretGenerator` with `literals`). It is not written as a `Secret` anywhere in the repository, and it was found only because the check looks at what is rendered.
- A file can carry the marks of having been scrambled and still have readable values, when the tool was told to scramble the wrong fields. So the check looks at each value, and not for the marks.
