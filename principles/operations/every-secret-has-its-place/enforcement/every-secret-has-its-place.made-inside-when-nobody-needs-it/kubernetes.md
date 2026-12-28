---
type: lookup-reference
title: every-secret-has-its-place.made-inside-when-nobody-needs-it in Kubernetes
description: Declare that a secret is made inside, with a length and no value, or leave it to the part that needs it.
status: written
---

# every-secret-has-its-place.made-inside-when-nobody-needs-it in Kubernetes

Tried on a small cluster with External Secrets, which both makes secrets and fetches them.

## Approaches

### Let the part that needs it make it

**When to pick it.** When the part can do it. Several operators that run databases make the password together with the database.

**Trade-offs.** Nothing to declare and nothing to go wrong between the two sides. The operator decides how the secret looks and what it is called.

**Sketch.**

```yaml
kind: Cluster                       # an operator that runs PostgreSQL
apiVersion: postgresql.cnpg.io/v1
metadata: { name: library }
spec:
  instances: 2
  storage: { size: 20Gi }
# it makes the user, the password and the secret "library-app",
# and the program takes its connection from there
```

### Declare a secret with a length

**When to pick it.** When the part does not make one itself.

**Trade-offs.** It makes the secret, and does not tell the other side. A database that was set up with the old password does not know the new one.

**Sketch.**

```yaml
kind: Password
apiVersion: generators.external-secrets.io/v1alpha1
metadata: { name: long }
spec: { length: 40, symbols: 0, noUpper: false, allowRepeat: true }
---
kind: ExternalSecret
apiVersion: external-secrets.io/v1
metadata: { name: session-key }
spec:
  refreshPolicy: CreatedOnce        # made once, and not again every hour
  target: { name: session-key }
  dataFrom:
    - sourceRef:
        generatorRef: { apiVersion: generators.external-secrets.io/v1alpha1, kind: Password, name: long }
```

## Pitfalls

- **A deleted secret comes back within seconds, with another value.** That is what one wants, and it locks a program out of a database that still has the first value. Try it once where both sides are there.
- Without `CreatedOnce` a new value is made at each interval. Everything that has read the old one goes on with it until it is started again.
- Do not make the key that scrambles stored data this way. It works perfectly until the day everything is built again.
