---
type: lookup-reference
title: anything-can-be-rebuilt.finished-when-the-check-passes in Kubernetes
description: A check that asks the systems from the inside, and reads one thing that was saved before.
status: written
---

# anything-can-be-rebuilt.finished-when-the-check-passes in Kubernetes

Tried with the small rehearsal, once with the key from the store and once with a key that had been made anew.

## Approaches

### Ask, and read something old

**When to pick it.** Always.

**Trade-offs.** The old thing must be put there once, and stay: a marker that belongs to nobody, saved with the real key.

**Sketch.**

```bash
# does it answer, seen from inside?
kubectl run ask --rm -i --quiet --restart=Never --image="$small_image" -- \
  wget -qO- -T9 http://library.library:8080/version || { echo "it does not answer"; exit 1; }

# can what was scrambled before be read?
key=$(kubectl get secret letters-key -n library -o jsonpath='{.data.key}' | base64 -d)
openssl enc -d -aes-256-cbc -pbkdf2 -a -pass "pass:$key" -in marker.enc 2>/dev/null | grep -q '^Dear' ||
  { echo "what was scrambled before cannot be read"; exit 1; }
```

## Pitfalls

- With a key that had been made anew, every program came up and answered. Only the second question failed.
- The marker is in the repository, scrambled, and the key is not. It says nothing to anybody who finds it.
- Better than this sketch is to let the system itself read the marker, since then its own way of reading is tried too.
