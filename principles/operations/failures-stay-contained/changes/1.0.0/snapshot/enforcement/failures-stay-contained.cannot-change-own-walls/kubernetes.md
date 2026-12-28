---
type: lookup-reference
title: failures-stay-contained.cannot-change-own-walls in Kubernetes
description: A policy in the cluster that refuses any change to a wall unless it comes from the process that applies the repository.
status: written
---

# failures-stay-contained.cannot-change-own-walls in Kubernetes

Tried on a small cluster with Flux applying the repository. The policy needs no extra program: Kubernetes has this kind built in.

## Approaches

### A policy that knows the one process

**When to pick it.** Whenever somebody can work inside a space, which is nearly always.

**Trade-offs.** It is a policy in the way of every change to these kinds. If it is wrong, it can also keep the right process out, so it is tried before it counts.

**Sketch.**

```yaml
kind: ValidatingAdmissionPolicy
apiVersion: admissionregistration.k8s.io/v1
metadata: { name: walls-stay }
spec:
  failurePolicy: Fail
  matchConstraints:
    resourceRules:
      - { apiGroups: [networking.k8s.io], apiVersions: ["*"], operations: [CREATE, UPDATE, DELETE], resources: [networkpolicies] }
      - { apiGroups: [""], apiVersions: ["*"], operations: [CREATE, UPDATE, DELETE], resources: [resourcequotas, limitranges] }
  matchConditions:
    - name: not-the-one-process
      expression: "request.userInfo.username != 'system:serviceaccount:flux-system:kustomize-controller'"
    - name: not-the-cluster-itself      # it empties a space that is removed
      expression: "!request.userInfo.username.startsWith('system:serviceaccount:kube-system:')"
  validations:
    - { expression: "false", message: "the walls of a space are changed in the platform's repository, not here" }
---
kind: ValidatingAdmissionPolicyBinding
apiVersion: admissionregistration.k8s.io/v1
metadata: { name: walls-stay }
spec:
  policyName: walls-stay
  validationActions: [Deny]
  matchResources: { namespaceSelector: { matchExpressions: [ { key: space, operator: Exists } ] } }
```

## Pitfalls

- **The ordinary role for a team, `edit`, may delete a `NetworkPolicy`.** Without the policy, a system with that role could take down its own wall with one command. It could not touch the ceiling: `edit` does not reach that.
- An expression with a mistake in it refuses everybody, also the one process. The first version asked for a field that is not always there, and then nobody could change a wall. Try each policy with the identity of that process, with `--dry-run=server`, before it is merged.
- The policy holds for spaces with a certain label. Whoever can take the label off has taken the wall off. Nobody but the one process should be able to change a space.
- With one Flux for each system, each has an identity of its own. The policy names the one that belongs to the platform, and never "any Flux".
