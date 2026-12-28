---
type: lookup-reference
title: every-secret-has-its-place.only-the-first-key-by-hand in Kubernetes
description: A policy in the cluster that lets only the part that fetches from the store make secrets, and one name by hand.
status: written
---

# every-secret-has-its-place.only-the-first-key-by-hand in Kubernetes

Tried on a small cluster with External Secrets. The policy needs no extra program: Kubernetes has this kind built in.

## Approaches

### A policy with one named exception

**When to pick it.** When people can work inside the spaces.

**Trade-offs.** What makes secrets for good reasons must be on the list: an operator that runs databases, one that fetches certificates, a tool that installs packages. Find them first, by letting the policy only warn for a week.

**Sketch.**

```yaml
kind: ValidatingAdmissionPolicy
apiVersion: admissionregistration.k8s.io/v1
metadata: { name: secrets-come-from-the-store }
spec:
  failurePolicy: Fail
  matchConstraints:
    resourceRules:
      - { apiGroups: [""], apiVersions: [v1], operations: [CREATE, UPDATE], resources: [secrets] }
  matchConditions:
    - name: not-the-part-that-fetches
      expression: "request.userInfo.username != 'system:serviceaccount:external-secrets:external-secrets'"
    - name: not-the-cluster-itself
      expression: "!request.userInfo.username.startsWith('system:serviceaccount:kube-system:')"
  validations:
    - expression: "object.metadata.name == 'first-key'"
      message: "a secret is not made by hand here: put it in the store, or let the system make it"
# and a ValidatingAdmissionPolicyBinding with validationActions: [Deny]
# (first [Warn]) for the namespaces that are spaces
```

## Pitfalls

- The name of the account that fetches depends on how it was installed. With a wrong name in the policy, nothing at all arrives from the store, and what is there already hides it until something is replaced.
- The policy sees who makes a secret, and not where the value is from. It stops what is done in a hurry, and not somebody who means harm.
