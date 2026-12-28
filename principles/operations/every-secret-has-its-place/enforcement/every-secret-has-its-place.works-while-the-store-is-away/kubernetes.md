---
type: lookup-reference
title: every-secret-has-its-place.works-while-the-store-is-away in Kubernetes
description: What was fetched last stays in the cluster when the store does not answer, and an alert says that nothing new arrives.
status: written
---

# every-secret-has-its-place.works-while-the-store-is-away in Kubernetes

Tried on a small cluster with External Secrets, which copies from the store into a `Secret` that the programs read.

## Approaches

### Cut the way, and look

**When to pick it.** On a schedule in a trial space, and when the part that fetches gets a new version.

**Trade-offs.** It proves that the last value stays, and not that a new system could be set up. It could not.

**Sketch.**

```bash
before=$(kubectl get secret mail-service-key -n walls-a -o jsonpath='{.metadata.uid} {.data.key}' | sha256sum)
kubectl patch secretstore store -n walls-a --type=merge -p "$(cat points-nowhere.json)"
sleep 90                                   # longer than the interval of the trial space
after=$(kubectl get secret mail-service-key -n walls-a -o jsonpath='{.metadata.uid} {.data.key}' | sha256sum)
ready=$(kubectl get externalsecret mail-service-key -n walls-a -o jsonpath='{.status.conditions[0].status}')
[ "$before" = "$after" ] || { echo "BAD: the secret changed or went away"; exit 1; }
[ "$ready" = False ]     || { echo "BAD: nobody can see that the store is away"; exit 1; }
echo "ok   the last value stays, and it shows"
```

### Tell somebody

**When to pick it.** Always. Since everything goes on working, nobody would notice by themselves.

**Trade-offs.** It also speaks up when one name is misspelled in one system. That goes to the owner of the system, and not to everybody.

**Sketch.**

```yaml
- alert: SecretsNoLongerArrive
  expr: externalsecret_status_condition{condition="Ready", status="False"} == 1
  for: 15m
  annotations:
    summary: "{{ $labels.namespace }}/{{ $labels.name }}: nothing new from the store"
```

## Pitfalls

- What was tried: the right to read was taken away, and later the secret was deleted in the store. Both times the last value stayed, and the state said that it could not be fetched. It stays because of a setting (`deletionPolicy: Retain`, which is what one gets without asking).
- A program that asks the store itself, instead of reading what was copied, does not follow this rule. It cannot start while the store is away.
- A new value in the store arrived within the interval. A program that reads its secrets only when it starts does not see it until it is started again.
