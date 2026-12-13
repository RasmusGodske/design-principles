#!/usr/bin/env sh
# The repository settings that only the owner can change: run it once, as the owner (it needs admin).
#   sh scripts/apply-settings.sh            show what it would do
#   sh scripts/apply-settings.sh --apply    do it
# 1. Allow auto-merge (squash only) and delete branches after merge.
# 2. Replace the "main" ruleset with .github/rulesets/main.json: pull requests and the checks `structure` and
#    `review` are required, force pushes and deletion are blocked, and only the admin role may bypass. (A
#    repository owned by a person cannot name GitHub Actions as a bypass actor; the release never pushes a commit.)
# 3. Set the variable AUTO_MERGE=on, which switches the auto-merge workflow on.
# 4. Optionally save the review agent's token (CLAUDE_CODE_OAUTH_TOKEN) as a secret (it is asked for, never stored in a file).
set -eu
# Run a gh call; on failure print what GitHub said, never hide it.
call() {
  if ! out=$("$@" 2>&1); then
    echo "FAILED: $*" >&2
    echo "$out" >&2
    exit 1
  fi
}
repo="${REPO:-RasmusGodske/design-principles}"
here="$(cd "$(dirname "$0")/.." && pwd)"
if [ "${1:-}" != "--apply" ]; then
  echo "Would, on $repo:"
  echo "  - allow auto-merge, squash merge only, delete branch on merge"
  echo "  - create or replace the ruleset 'main' from .github/rulesets/main.json"
  echo "  - set the variable AUTO_MERGE=on, so the auto-merge workflow runs (it does nothing until then)"
  echo "  - ask for CLAUDE_CODE_OAUTH_TOKEN and save it as a repository secret (skip with an empty answer)"
  echo "Run again with --apply."
  exit 0
fi
call gh api -X PATCH "repos/$repo" -F allow_auto_merge=true -F delete_branch_on_merge=true -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false
echo "auto-merge on"
existing=$(gh api "repos/$repo/rulesets" --jq '.[] | select(.name=="main") | .id' || true)
if [ -n "$existing" ]; then
  call gh api -X PUT "repos/$repo/rulesets/$existing" --input "$here/.github/rulesets/main.json"
  echo "ruleset 'main' replaced"
else
  call gh api -X POST "repos/$repo/rulesets" --input "$here/.github/rulesets/main.json"
  echo "ruleset 'main' created"
fi
call gh variable set AUTO_MERGE --body on --repo "$repo"
echo "auto-merge workflow switched on (variable AUTO_MERGE)"
printf 'Claude Code OAuth token for the review agent (empty to skip, e.g. when already saved): '
stty -echo 2>/dev/null || true
read -r key
stty echo 2>/dev/null || true
echo
if [ -n "$key" ]; then
  printf '%s' "$key" | gh secret set CLAUDE_CODE_OAUTH_TOKEN --repo "$repo"
  echo "secret CLAUDE_CODE_OAUTH_TOKEN saved"
fi
