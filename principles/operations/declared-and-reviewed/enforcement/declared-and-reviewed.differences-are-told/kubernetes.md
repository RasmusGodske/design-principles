---
type: lookup-reference
title: declared-and-reviewed.differences-are-told in Kubernetes
description: An alert for everything the process applies, puts back or cannot apply, declared beside it in the repository.
status: written
---

# declared-and-reviewed.differences-are-told in Kubernetes

Tried on a small cluster with Flux applying the repository. Other tools that apply a repository have the same parts under other names.

## Approaches

### Tell somebody, and watch for what is switched off

**When to pick it.** Always. It is a few lines in the repository, beside what it watches.

**Trade-offs.** The message also comes when a merged change is applied. Send those to a place that is not an alarm, or tell the two apart by whether the revision is new.

**Sketch.**

```yaml
apiVersion: notification.toolkit.fluxcd.io/v1
kind: Alert
metadata: { name: applied, namespace: flux-system }
spec:
  providerRef: { name: platform-channel }
  eventSeverity: info          # "Deployment/default/site configured"; "could not apply" comes as an error
  eventSources:
    - { kind: Kustomization, name: "*" }
---
# and in the metrics: a Kustomization or HelmRelease with spec.suspend = true for more than a day
```

## Pitfalls

- The message for a thing that was put back reads like the one for a merged change that was applied: "Deployment/default/site configured". The revision tells them apart: with a change by hand it is the one from before.
- "Could not apply" is sent as an error. It is the one to put on the loudest channel, because from then on nothing in that group is applied, neither repairs nor merged changes.
- The message does not say who made the change. That stands in the managed fields of the object, until it is put back, and in the audit log of the API server.
