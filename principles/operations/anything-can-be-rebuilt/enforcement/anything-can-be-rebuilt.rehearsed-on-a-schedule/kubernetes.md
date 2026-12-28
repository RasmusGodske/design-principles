---
type: lookup-reference
title: anything-can-be-rebuilt.rehearsed-on-a-schedule in Kubernetes
description: A script that builds the platform in an empty cluster inside one machine, runs the check, times it and removes it; and the same steps on real servers.
status: written
---

# anything-can-be-rebuilt.rehearsed-on-a-schedule in Kubernetes

Tried with kind, which runs a cluster inside one machine, and Flux applying a public repository.

## Approaches

### Small: inside one machine

**When to pick it.** On every change to the platform, and as the first step for a project that has never rehearsed.

**Trade-offs.** A small platform took 79 seconds, with the images of the cluster already there. It says nothing about the network, the disks or the limits of the real provider, and its time is not the time to promise.

**Sketch.**

```bash
set -euo pipefail
name=rehearsal-$RANDOM; allowed=${ALLOWED_MINUTES:-30}; start=$SECONDS
export KUBECONFIG=$(mktemp)                      # it knows the new place and no other
trap 'kind delete cluster --name "$name"' EXIT   # also when it fails
step() { echo "$(( SECONDS - start ))s  $*"; }

kind create cluster --name "$name" --quiet;      step "empty servers"
flux install;                                    step "the process that applies the repository"
./hand-over-the-first-key.sh                     # the only secret that is not fetched
kubectl apply -f pointer-to-the-repository.yaml; step "pointed at the repository"
kubectl wait kustomization/everything -n flux-system --for=condition=Ready --timeout="${allowed}m" ||
  { step "FAILED: not everything came up"; kubectl get kustomizations -A; exit 1; }
./check.sh || { step "FAILED: the check"; exit 1; }

took=$(( (SECONDS - start + 59) / 60 )); echo "took $took minutes, allowed $allowed"
[ "$took" -le "$allowed" ]
```

### Large: the same script on real servers

**When to pick it.** On the schedule that the stakes ask for.

**Trade-offs.** It costs some servers for an hour, and an account that has nothing else in it. **This one has not been tried here**; the steps are the same, with the first line exchanged for what orders the servers, and one more for putting back the data.

**Sketch.**

```bash
# order-servers and restore-newest stand for your own; no such tools exist
# instead of kind, in an account of its own:
order-servers --from clusters/platform/servers.yaml --account rehearsal
# and before the check, for each system that has data:
restore-newest library-loans --into "$name"      # see: any moment can be restored
```

## Pitfalls

- Everything is removed at the end, also when a step fails. A rehearsal that leaves its servers behind costs money every month, and is found on the bill.
- Wait for the one thing that stands for everything (`wait: true` on the outermost `Kustomization`). Waiting for "all" waits only for those that exist at that moment, and the inner ones do not exist yet.
- Three rehearsals at the same time on one machine all stopped halfway. The machine had run out of something that every cluster needs a little of (`inotify` instances), and the message was only in the log of the cluster. Run one at a time.
- The images come from the same place as always. If that place is on the platform, the rehearsal passes and the real rebuild does not.
