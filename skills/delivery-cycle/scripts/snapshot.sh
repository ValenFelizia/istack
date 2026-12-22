#!/usr/bin/env bash
# Print a tree SHA of the working tree, uncommitted and untracked files included.
# Leaves the index and branches alone. A local ref keeps git gc from deleting it.
# Usage: snapshot.sh <slug> <label>    (a repeated label moves the ref)
set -euo pipefail
slug=${1:?slug} label=${2:?label}
cd "$(git rev-parse --show-toplevel)"
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
index=$(git rev-parse --git-path index)
if [ -f "$index" ]; then cp "$index" "$dir/index"; fi
export GIT_INDEX_FILE="$dir/index"
git add -A
tree=$(git write-tree)
git update-ref "refs/delivery/$slug/$label" "$tree"
echo "$tree"
