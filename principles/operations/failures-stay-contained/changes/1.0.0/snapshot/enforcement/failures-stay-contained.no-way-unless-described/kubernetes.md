---
type: lookup-reference
title: failures-stay-contained.no-way-unless-described in Kubernetes
description: A wall on both sides that belongs to every space, and an opening that names who may come and to which door.
status: written
---

# failures-stay-contained.no-way-unless-described in Kubernetes

Tried on a small cluster with a network that applies `NetworkPolicy`.

## Approaches

### The wall that every space has

**When to pick it.** Always. It is part of the template of a space.

**Trade-offs.** A program can no longer reach the internet or the cluster's own interface either, unless that is described. That is meant, and the first days bring a few "why can it not connect".

**Sketch.**

```yaml
kind: NetworkPolicy
apiVersion: networking.k8s.io/v1
metadata: { name: walls, namespace: library-loans }
spec:
  podSelector: {}                              # every pod in the space
  policyTypes: [Ingress, Egress]
  ingress:
    - from: [ { podSelector: {} } ]            # only from the same space
  egress:
    - to: [ { podSelector: {} } ]
    - to:                                      # and to ask for an address
        - namespaceSelector: { matchLabels: { kubernetes.io/metadata.name: kube-system } }
          podSelector: { matchLabels: { k8s-app: kube-dns } }
      ports: [ { port: 53, protocol: UDP }, { port: 53, protocol: TCP } ]
```

### An opening

**When to pick it.** When one system needs another. It lies with the system that is called; the one that calls needs the same thing turned round, as a way out.

**Trade-offs.** Two pieces for one way, since both walls are opened. That is a little work, and it means that neither system can open a way alone.

**Sketch.**

```yaml
kind: NetworkPolicy
apiVersion: networking.k8s.io/v1
metadata: { name: rooms-may-ask-for-members, namespace: library-loans }
spec:
  podSelector: { matchLabels: { app: members-api } }      # one door, not the space
  policyTypes: [Ingress]
  ingress:
    - from:
        - namespaceSelector: { matchLabels: { space: library-rooms } }
      ports: [ { port: 8080 } ]
```

## Pitfalls

- Not every network for Kubernetes applies these policies. On one that does not, they are accepted, stored and shown, and do nothing. Only a call that is tried tells the difference.
- Policies add up. One that allows more can always be put beside the wall, and then it holds. So who may make one matters as much as the wall.
- A pod on the network of the server itself (`hostNetwork: true`) stands outside the walls. The label `pod-security.kubernetes.io/enforce: restricted` on the space refuses such pods.
- The name in an opening is a label on a space. Whoever can put labels on spaces can take any name.
