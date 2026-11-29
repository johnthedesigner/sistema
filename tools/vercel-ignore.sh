#!/usr/bin/env bash
# Vercel's ignore step: exit 0 skips the build, exit 1 builds.
# Skips only when every change since the last deployed commit is a record-only
# file. Vercel clones shallowly, so when that commit isn't in the clone (a push
# of more commits than the clone depth), build rather than fail.
base="${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}"
if ! git cat-file -e "${base}^{commit}" 2>/dev/null; then
  echo "Previous commit ${base} isn't in the clone; building."
  exit 1
fi
git diff --quiet "$base" HEAD -- . \
  ':(exclude)docs' ':(exclude)tasks' ':(exclude)logs' ':(exclude)_meta' \
  ':(exclude)SESSION_LOG.md' ':(exclude)AGENTS.md'
