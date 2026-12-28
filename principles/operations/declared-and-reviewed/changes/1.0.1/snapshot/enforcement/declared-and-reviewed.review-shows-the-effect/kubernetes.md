---
type: lookup-reference
title: declared-and-reviewed.review-shows-the-effect in Kubernetes
description: Render the description before and after the change and show the difference, with no key to the cluster; or ask the cluster itself, where a key may lie in the build.
status: written
---

# declared-and-reviewed.review-shows-the-effect in Kubernetes

Tried on a small cluster with Flux applying the repository. Other tools that apply a repository have the same parts under other names.

## Approaches

### Render both sides and compare

**When to pick it.** The ordinary choice. It needs the repository and nothing else, so no key to the cluster lies where the builds run.

**Trade-offs.** It shows what the repository leads to, not what the cluster makes of it: a value the cluster fills in, or something changed by hand there, does not show.

**Sketch.**

```bash
set -euo pipefail
git worktree add -q ../before "$(git merge-base origin/main HEAD)"
changed=0
for system in clusters/*/; do
  kubectl kustomize "../before/$system" > /tmp/before.yaml 2>/dev/null || : > /tmp/before.yaml   # new system
  kubectl kustomize "$system" > /tmp/after.yaml                                                  # must work
  if ! diff -U3 /tmp/before.yaml /tmp/after.yaml > /tmp/diff.txt; then
    changed=1; printf '### %s\n```diff\n%s\n```\n' "$system" "$(cat /tmp/diff.txt)" >> effect.md
  fi
done
[ "$changed" = 1 ] || echo "This changes nothing that runs." > effect.md
```

### Ask the cluster

**When to pick it.** Where the check runs inside the cluster, or a key there may lie in the build. Also by hand, by somebody with access that can read.

**Trade-offs.** It shows the true effect, also what was changed by hand meanwhile. The price is a key to the cluster in the hands of every build, which is what the rule of the one writer tries to avoid.

**Sketch.**

```bash
# exit 0: nothing would change. 1: something would. Above 1: it could not tell.
code=0; flux diff kustomization library --path ./clusters/library --progress-bar=false || code=$?
[ "$code" -le 1 ] || { echo "the difference could not be worked out"; exit 1; }
```

## Pitfalls

- A difference shows secret values if the description holds them. If secrets are only named there, and fetched where it runs, there is nothing to leak.
- Render the packages the systems are made of too. A new version of a package is one changed word in the repository and forty changed objects on the cluster.
- The first sketch renders one folder for each system, holding what runs. Where a folder holds only pointers to other folders, follow them: rendering the pointers shows a change to a pointer, and nothing of what it leads to.
- An empty difference and a failed one look the same when errors are swallowed. The side of the pull request must be able to fail.
- A long difference is not read. Put one line per system above it: what is new, changed and gone.
