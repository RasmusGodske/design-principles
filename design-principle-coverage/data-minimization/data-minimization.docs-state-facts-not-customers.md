---
status: checked
check: gate
version: 1.0.1
---

`check.sh` fails the build on any customer or project word in a principle outside `examples/`, `enforcement/` and `changes/`, and the review lens `agnostic-text` reads the rest. It does not know a customer it was never told about.
