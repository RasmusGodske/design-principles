---
type: lookup-reference
title: declared-and-reviewed.hand-changes-are-put-back in Kubernetes
description: Change a described object on purpose and wait for it to be put back; and turn the message about it into an alert.
status: written
---

# declared-and-reviewed.hand-changes-are-put-back in Kubernetes

Tried on a small cluster with Flux applying the repository. Other tools that apply a repository have the same parts under other names.

## Approaches

### Change something on purpose, on a schedule

**When to pick it.** Always, once a day or so, on an object made for it, so that nothing real is touched.

**Trade-offs.** It proves the process for one object in one place. A switched-off process for another system is found by the second approach.

**Sketch.**

```bash
set -euo pipefail
want=$(kubectl get configmap canary -n canary -o jsonpath='{.data.word}')
kubectl patch configmap canary -n canary -p '{"data":{"word":"changed-by-hand"}}'
for i in $(seq 1 20); do
  sleep 15
  now=$(kubectl get configmap canary -n canary -o jsonpath='{.data.word}')
  [ "$now" = "$want" ] && { echo "put back after about $((i * 15)) seconds"; exit 0; }
done
echo "still changed after 5 minutes: is the process running?"; exit 1
```

### Tell somebody, and watch for what is switched off

**When to pick it.** Always, beside the first. It is a few lines in the repository.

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

- **A change by hand can stop the process instead of being put back.** The number of a service's port was changed, and the process could then not apply the description: it saw two ports with one name. From then on nothing else in that group was applied either, not the next change by hand and not a merged one, until the service was deleted by hand. So the alert for "could not apply" matters more than the one for "put back".
- What was put back within the round of one minute: another image, an added setting, an added label, a deleted service.
- The time to be put back is the interval in the description. The usual ten minutes or an hour is fine for this, and too long for a test that waits five.
- A number that something else is meant to change, such as how many copies run, must not stand in the description. Otherwise the two change it back and forth for ever.
- The identity that makes the test change can change something. Give it the one object, and nothing more.
