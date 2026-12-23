---
type: how-to-guide
title: Operators Can Look, on Kubernetes
description: A role that can read a cluster's state, logs and metrics and nothing else, an access per operator, the three ways in, and what was learned when agents used it to find faults on real servers.
---

# Operators Can Look, on Kubernetes

A role like this one was tried on real servers with invented data. Agents that had never seen the cluster used it to find faults made on purpose.

## The role

Kubernetes has no "everything but secrets", so the role names what may be read:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata: { name: operator-read }
rules:
  - { apiGroups: [""], resources: [namespaces, nodes, pods, services, events, configmaps, persistentvolumeclaims], verbs: [get, list, watch] }
  - { apiGroups: [""], resources: [pods/log], verbs: [get] }
  - { apiGroups: [apps], resources: [deployments, statefulsets, daemonsets, replicasets], verbs: [get, list, watch] }
  - { apiGroups: [batch], resources: [jobs, cronjobs], verbs: [get, list, watch] }
  - { apiGroups: [metrics.k8s.io], resources: [nodes, pods], verbs: [get, list] }
```

Add the resources of whatever else runs in the cluster: the database operator, the deployment tool, the certificates. The built-in role `view` is a quick start: it leaves out secrets too, and also nodes and most of what operators add.

**Never in it:** `secrets`, `*`, a verb other than get, list and watch, and `pods/exec`, `pods/attach`, `pods/portforward`, `pods/proxy` and `nodes/proxy`. The last ones look like reading and can run commands or reach any port.

## An access per operator

One binding, with one subject per operator, so the audit log shows the name:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata: { name: operator-read }
roleRef: { apiGroup: rbac.authorization.k8s.io, kind: ClusterRole, name: operator-read }
subjects:
  - { apiGroup: rbac.authorization.k8s.io, kind: User, name: anna }
  - { apiGroup: rbac.authorization.k8s.io, kind: User, name: library-agent }
```

## The ways in

- **A key that can only read:** a certificate or a token for one of the names above, used with `kubectl`.
- **Tools or pages:** a dashboard such as Grafana behind the sign-in people already have, or an MCP server for Kubernetes that an agent talks to, running with the read role.
- **One place in front:** a gateway or an identity-aware proxy that holds the key, knows who asks and writes it down.

Whichever it is, the cluster's API is not on the open internet.

## Trying that it is refused

```
$ kubectl auth can-i get secrets --all-namespaces --as library-agent          no
$ kubectl auth can-i create pods --subresource=exec --all-namespaces --as library-agent    no
$ kubectl auth can-i get pods --subresource=exec --all-namespaces --as library-agent       no
$ kubectl auth can-i patch deployments --all-namespaces --as library-agent    no
```

Ask with `--subresource`: `pods/exec` in this command means a pod named `exec`, and the answer is "no" also for somebody who can open a shell. Ask for `get` as well as `create`, since either can be enough to open one.

## What trying it taught

- **It was enough.** Five faults were made on purpose, one at a time, and five agents named the cause in 25 to 73 seconds each.
- **It found what nobody was looking for.** One agent, after another fault, saw that an alarm counted a number that was never collected, so it could never have rung.
- **Give logs and metrics through the same door**, with the right to ask and not to write or delete.
- **A setting that holds a password is shown**, because a ConfigMap is not a Secret. Keep them apart, and search for it.
- **The one who makes the fault leaves traces**: two agents saw it in a commit's title. Give the fault an innocent name.
