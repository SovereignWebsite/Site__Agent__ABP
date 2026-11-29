#!/usr/bin/env bash
# For each repository: clone without blobs over 500 KB; the blobs left out are the files over 500 KB.
# Output: repo<TAB>path<TAB>in_dev_head(yes/no)<TAB>first_commit. Read-only; each clone is deleted after.
set -u; W=$1; OUT=$2; : > "$OUT"
while read -r repo; do
  d="$W/r"; rm -rf "$d"
  if ! timeout 300 git clone -q --bare --filter=blob:limit=512000 "https://github.com/$repo" "$d" 2>/dev/null; then echo -e "$repo\t(clone failed)" >> "$OUT"; continue; fi
  cd "$d" || continue
  git rev-list --objects --all --missing=print 2>/dev/null | sed -n 's/^?//p' | sort -u > ../missing
  if [ -s ../missing ]; then
    git ls-tree -r HEAD 2>/dev/null | awk '{print $3"\t"$4}' | sort > ../head
    git log --all --raw --no-abbrev --format='@%h' 2>/dev/null | awk '/^@/{c=substr($0,2);next} /^:/{split($0,a," "); split($0,t,"\t"); print a[4]"\t"t[2]"\t"c}' | sort -u -k1,2 > ../hist
    while read -r oid; do
      grep -P "^$oid\t" ../hist | head -3 | while IFS=$'\t' read -r o p c; do
        h=$(grep -qP "^$oid\t" ../head && echo yes || echo no); echo -e "$repo\t$p\t$h\t$c" >> "$OUT"; done
    done < ../missing
  fi
  cd "$W"; rm -rf "$d"
done
echo DONE >> "$OUT"
