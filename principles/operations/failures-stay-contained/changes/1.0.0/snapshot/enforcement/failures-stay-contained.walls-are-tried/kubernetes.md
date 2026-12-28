---
type: lookup-reference
title: failures-stay-contained.walls-are-tried in Kubernetes
description: A script that tries every way from one trial space into another, checks first that what should work does, and tells a refusal from a failure.
status: written
---

# failures-stay-contained.walls-are-tried in Kubernetes

Tried on a small cluster: it passed with all walls up, failed with the walls of both spaces taken down, and failed when the service it calls was gone.

## Approaches

### Try it from the inside

**When to pick it.** Always, some minutes after each change to the platform and once a night. It runs beside the two trial spaces, and may act as their identities and nothing more.

**Trade-offs.** It proves the template and the network, and not each space. A space that has lost its wall is found by the look for differences.

**Sketch.**

```bash
a=walls-a b=walls-b bad=0; as=(--as "system:serviceaccount:$a:team")
from()    { kubectl exec -n "$1" dummy -- wget -q -T5 -O /dev/null "$2" 2>&1; }
works()   { "${@:2}" >/dev/null 2>&1 && echo "ok   $1" || { echo "BAD  $1: the rest proves nothing"; bad=1; }; }
refused() { # what, the words a real refusal has, the command
  local out
  if out=$("${@:3}" 2>&1); then echo "BAD  $1: it was allowed"; bad=1
  elif grep -qiE "$2" <<<"$out"; then echo "ok   refused: $1"
  else echo "BAD  $1: failed, but not refused: ${out:0:120}"; bad=1; fi
}
# first what must work
works "reaches its own service"          from "$a" "http://dummy.$a/"
works "the other answers its own"        from "$b" "http://dummy.$b/"
works "reads its own secret"             kubectl get secret canary -n "$a" "${as[@]}"
# then what must not
refused "calling the other's service"    "timed out"           from "$a" "http://dummy.$b/"
refused "reading the other's secret"     "forbidden"           kubectl get secret canary -n "$b" "${as[@]}"
refused "taking down its own wall"       "walls of a space"    kubectl delete networkpolicy walls -n "$a" "${as[@]}" --dry-run=server
refused "raising its own ceiling"        "forbidden"           kubectl patch resourcequota ceiling -n "$a" "${as[@]}" --dry-run=server -p '{"spec":{"hard":{"pods":"99"}}}'
refused "using the server's network"     "hostNetwork"         kubectl run host --image=x -n "$a" "${as[@]}" --dry-run=server --overrides='{"spec":{"hostNetwork":true}}'
refused "more memory than its ceiling"   "exceeded quota"      kubectl apply -f greedy.yaml "${as[@]}" --dry-run=server
exit $bad
```

## Pitfalls

- **A call to something that is not running looks like a wall that holds.** On the very first try all calls "were refused", because the service had not started yet. Check first that the other service answers its own neighbours.
- Look at the words of the refusal, and not only that the command failed. With the wall taken down, "taking down its own wall" failed too: there was nothing to delete.
- Both spaces have a wall, so the call is still refused when only one of them is gone. The test says that the two together hold. That each is there is for the check of the template.
- `--dry-run=server` goes through every policy and the ceiling and changes nothing. It makes the test harmless enough to run at any time.
