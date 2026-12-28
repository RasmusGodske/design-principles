---
type: lookup-reference
title: failures-stay-contained.each-has-a-ceiling in Kubernetes
description: A ceiling for the whole space and an ordinary size for each program in it, and two programs that try to break them.
status: written
---

# failures-stay-contained.each-has-a-ceiling in Kubernetes

Tried on a small cluster, with two spaces on the same server.

## Approaches

### A ceiling on the space, and a size for whoever forgets

**When to pick it.** Always. It is part of the template of a space.

**Trade-offs.** With a ceiling on memory, a program that does not say how much it needs would be refused. The second part gives it an ordinary size, which is right for small programs and too little for large ones.

**Sketch.**

```yaml
kind: ResourceQuota
apiVersion: v1
metadata: { name: ceiling, namespace: library-loans }
spec:
  hard:
    requests.memory: 2Gi              # what is promised, and what the servers must have
    limits.memory: 4Gi                # where it is stopped
    limits.cpu: "4"
    limits.ephemeral-storage: 5Gi     # the server's own disk: logs, temporary files
    requests.storage: 50Gi            # disks that are kept
    pods: "30"
---
kind: LimitRange
apiVersion: v1
metadata: { name: ordinary-size, namespace: library-loans }
spec:
  limits:
    - type: Container
      defaultRequest: { memory: 64Mi, cpu: 50m, ephemeral-storage: 100Mi }
      default: { memory: 128Mi, cpu: 250m, ephemeral-storage: 200Mi }
```

### A program that takes all it can

**When to pick it.** When the ceilings are new, and on a schedule in the two spaces that exist for trying the walls.

**Trade-offs.** It really does use the memory of a server for a few seconds, up to the ceiling. Keep the ceiling of the trial spaces low.

**Sketch.**

```bash
python - <<'EOF'        # in a pod with no size of its own
x = []
while True: x.append(bytearray(10**7)); print(len(x) * 10, "MB")
EOF
# seen: stopped at 120 MB, reason OOMKilled. A second pod that wrote 600 MB to /tmp:
#   reason Evicted, "local storage usage exceeds the total limit of containers 200Mi"
# asked for 2Gi where the space may have 1Gi: refused, "exceeded quota: ceiling"
# the neighbour: 0 restarts
```

## Pitfalls

- A program over its ceiling for memory is stopped at once. One over its ceiling for the processor is only slowed, and it looks like a slow system and not like a ceiling.
- The disk of the server is the one that is forgotten. A server with a full disk stops programs from every space on it.
- It took some seconds before the program that filled the disk was stopped, since that is measured now and then. Something that writes fast can go past the ceiling before it is seen.
- A ceiling says what a system may take, not that it is there. The room promised to all of them must be held against what the servers have.
