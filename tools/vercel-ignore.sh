#!/usr/bin/env bash
# Vercel's ignore step: exit 0 skips the build, exit 1 builds.
# Skips only when every change since the last deployed commit is a record-only
# file. A branch's first push always builds. Vercel clones shallowly, so when that commit isn't in the clone (a push
# of more commits than the clone depth), build rather than fail.
# A branch's first push has no previous deployment to compare with: build.
if [ -z "${VERCEL_GIT_PREVIOUS_SHA}" ]; then
  echo "No previous deployment on this branch; building."
  exit 1
fi
base="${VERCEL_GIT_PREVIOUS_SHA}"
if ! git cat-file -e "${base}^{commit}" 2>/dev/null; then
  echo "Previous commit ${base} isn't in the clone; building."
  exit 1
fi
git diff --quiet "$base" HEAD -- . \
  ':(exclude)docs' ':(exclude)tasks' ':(exclude)logs' ':(exclude)_meta' \
  ':(exclude)SESSION_LOG.md' ':(exclude)AGENTS.md'
