#!/usr/bin/env bash
# git pre-push hook: run abp/media-check.mjs on what is about to be pushed, and refuse the push if it fails.
# Install in a clone (local, not committed): cp abp/pre-push.sh .git/hooks/pre-push && chmod +x .git/hooks/pre-push
# Media goes to a vault; files over 500 KB need a decision record (abp/policies.json size.exempt).
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
z=0000000000000000000000000000000000000000; empty=$(git hash-object -t tree /dev/null)
while read -r lref lsha rref rsha; do
  [ "$lsha" = "$z" ] && continue
  if [ "$rsha" = "$z" ]; then base=$(git merge-base "$lsha" "refs/remotes/origin/${rref#refs/heads/}" 2>/dev/null || echo "$empty"); else base=$rsha; fi
  node abp/media-check.mjs "$base" "$lsha" || { echo "pre-push: refused by abp/media-check.mjs (see above)"; exit 1; }
done
