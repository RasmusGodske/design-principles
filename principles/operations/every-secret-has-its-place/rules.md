---
type: lookup-reference
title: Every Secret Has Its Place — rules
description: Every rule of Every Secret Has Its Place, each as one statement with its stable key.
---

# Every Secret Has Its Place — rules

The store is the place outside the running system where secrets are kept. Readable means that whoever sees the file can use the secret; a scrambled value whose key lies elsewhere is not readable.

## Rules

- `every-secret-has-its-place.never-readable-in-a-repository`: No secret lies readable in a repository.
- `every-secret-has-its-place.made-inside-when-nobody-needs-it`: A secret that no person needs to know is made by the running system itself.
- `every-secret-has-its-place.can-be-opened-when-needed-back`: A secret that may be needed back is kept outside the running system, where a person can open it.
- `every-secret-has-its-place.each-system-opens-only-its-own`: The key a system has to the store opens only that system's own secrets.
- `every-secret-has-its-place.only-the-first-key-by-hand`: The key to the store is the only secret that is handed over by hand.
- `every-secret-has-its-place.works-while-the-store-is-away`: A running system keeps working while the store is away.
- `every-secret-has-its-place.replaced-without-standing-still`: A secret can be replaced while the system runs.
- `every-secret-has-its-place.keys-end-by-themselves`: A key that lets somebody into a running system stops working by itself.

## Retired

None yet.
