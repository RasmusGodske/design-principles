---
type: lookup-reference
title: every-secret-has-its-place.each-system-opens-only-its-own in Kubernetes
description: One area in the store and one key for each system, a way to the store that belongs to one space, and a test that asks for the neighbour's secret.
status: written
---

# every-secret-has-its-place.each-system-opens-only-its-own in Kubernetes

Tried on a small cluster with External Secrets, between two spaces and two stores.

## Approaches

### A way to the store that belongs to the space

**When to pick it.** Always, when the store can be divided into areas with a key for each.

**Trade-offs.** One more key to hand over for each system. That is the first key, and it is handed over once.

**Sketch.**

```yaml
kind: SecretStore                   # belongs to one space. Not ClusterSecretStore.
apiVersion: external-secrets.io/v1
metadata: { name: store, namespace: library-loans }
spec:
  provider:
    # the store of your choice, with the area of this one system,
    # and the key that opens only that area:
    #   secretRef: { name: first-key, key: token }
---
kind: ExternalSecret                # only names. This is what lies in the repository.
apiVersion: external-secrets.io/v1
metadata: { name: mail-service-key, namespace: library-loans }
spec:
  refreshInterval: 1h
  secretStoreRef: { kind: SecretStore, name: store }
  target: { name: mail-service-key }
  data: [ { secretKey: key, remoteRef: { key: mail-service } } ]
```

### Ask for the neighbour's secret

**When to pick it.** In the test that tries the walls between the two trial spaces.

**Trade-offs.** It proves the two trial areas. That every area is made in the same way is up to the template of a space.

**Sketch.**

```bash
# in space a: one way to a's own area and one to b's area, both with a's key
kubectl wait externalsecret/own      -n walls-a --for=condition=Ready --timeout=60s || exit 1
kubectl wait externalsecret/of-other -n walls-a --for=condition=Ready --timeout=30s &&
  { echo "BAD: a's key opened b's secret"; exit 1; }
kubectl get secret of-other -n walls-a 2>/dev/null && { echo "BAD: it is there"; exit 1; }
echo "ok   refused: reading the other's secret from the store"
```

## Pitfalls

- **A `ClusterSecretStore` is open to every space unless it says which.** In the test, a team that may only work in its own space wrote five lines that named such a store, and had the neighbour's key a few seconds later. With `conditions` that name the spaces it was refused.
- The ordinary role for a team may make an `ExternalSecret`. So it is the store that must refuse. Not letting anybody ask is not a wall.
- Some stores let a key see a whole organisation or a whole project, and nothing smaller. Find out what the smallest area is before choosing one: that is how finely the systems can be kept apart.
