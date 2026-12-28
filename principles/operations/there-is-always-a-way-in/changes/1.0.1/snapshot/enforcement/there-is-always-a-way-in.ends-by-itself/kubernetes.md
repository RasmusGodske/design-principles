---
type: lookup-reference
title: there-is-always-a-way-in.ends-by-itself in Kubernetes
description: Let the cluster make a key with an end for an account that is made for this one time, and remove the account to end it earlier.
status: written
---

# there-is-always-a-way-in.ends-by-itself in Kubernetes

The first approach was tried on a small cluster, and the second was not.

## Approaches

### An account for this one time, and a key that ends

**When to pick it.** For the level that reaches what runs on the cluster. The cluster must answer, or it cannot make the key.

**Trade-offs.** The account and its right stay behind when the key has ended. They open nothing any more, and a job can remove them.

**Sketch.**

```bash
set -euo pipefail
admin=$1 minutes=$2 out=$HOME/.way-in/kubeconfig            # outside the repository
[ "$minutes" -ge 10 ] && [ "$minutes" -le 480 ] || { echo "between 10 minutes and 8 hours"; exit 1; }
k() { kubectl --kubeconfig "$admin" "$@"; }

who="way-in-$(date -u +%Y%m%d-%H%M%S)"                      # one account for each time: the log says which
k create serviceaccount "$who" -n kube-system
k create clusterrolebinding "$who" --clusterrole=cluster-admin --serviceaccount="kube-system:$who"
token=$(k create token "$who" -n kube-system --duration="${minutes}m")

umask 077; mkdir -p "$(dirname "$out")"
k config view --raw --minify --flatten -o json |
  jq --arg t "$token" '.users[0].user = { token: $t }' > "$out"
echo "$who, for $minutes minutes. To end it earlier:"
echo "  kubectl delete serviceaccount $who -n kube-system"
# the check: two minutes after its time, this must be refused
#   kubectl --kubeconfig "$out" get nodes   → Unauthorized
```

### A certificate that ends, for the servers underneath

**When to pick it.** For the level below, when the cluster itself does not answer. With Talos, the tool that manages the servers makes one.

**Trade-offs.** **Not tried here**; it is what the tool offers. This level can erase a server, and with it one can always make a key for the level above.

**Sketch.**

```bash
# from the highest key, one that ends after two hours
talosctl config new "$HOME/.way-in/talosconfig" --roles os:admin --crt-ttl 2h
```

## Pitfalls

- **The cluster agrees to a key that lasts a year** when one asks for it: 9000 hours were accepted without a word. The limit must be in the script, or in the settings of the API server (`--service-account-max-token-expiration`).
- It does not make a key for less than ten minutes, and goes on accepting one for about a minute after its time.
- After the account was deleted, its key still worked for some seconds. It was refused after eleven.
- The ordinary admin file of a cluster holds a certificate that lasts for a year and cannot be taken back one by one. It is the one never to hand out.
