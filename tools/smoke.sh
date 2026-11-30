#!/usr/bin/env bash
# Smoke test of a deployed Sistema (docs/META-PLAN.md, end of a phase): /llms.txt, each workflow's
# raw and full text, every tool's GET example from /api, /mcp, and the skill downloads.
# Every request carries a test- visit ID, so analytics marks it internal (docs/v2/analytics.md).
# Usage: npm run smoke [-- <base URL>]   (default: production)
set -u
B="${1:-https://sistema.johnthedesigner.com}"
B="${B%/}"
C="test-$(uuidgen | tr 'A-Z' 'a-z')"
MCP_HEADERS=(-H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -H 'mcp-protocol-version: 2025-06-18')
pass=0
fail=0
out="$(mktemp)"
trap 'rm -f "$out"' EXIT

with_c() { case "$1" in *\?*) echo "$1&c=$C" ;; *) echo "$1?c=$C" ;; esac; }
ok() { pass=$((pass + 1)); }
bad() { fail=$((fail + 1)); echo "FAIL $*"; }
get() {
  local code
  code=$(curl -s -m 60 -o "$out" -w '%{http_code}' "$@")
  if [ "$code" = 200 ]; then ok; else bad "$code $*"; fi
}

get "$(with_c "$B/llms.txt")"
for w in start audit patterns update; do
  get "$(with_c "$B/raw/workflows/$w")"
  get "$(with_c "$B/raw/workflows/$w/full")"
done

examples=$(curl -s -m 60 "$(with_c "$B/api")" | python3 -c "import json,sys;[print(t['example']) for t in json.load(sys.stdin)['tools']]")
[ -n "$examples" ] || bad "no tool examples in $B/api"
for u in $examples; do get "$(with_c "$u")"; done

get -X POST "${MCP_HEADERS[@]}" --data '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' "$(with_c "$B/mcp")"
grep -q '"next_step"' "$out" && ok || bad "/mcp tools/list has no next_step"
get -X POST "${MCP_HEADERS[@]}" --data '{"jsonrpc":"2.0","id":2,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"smoke","version":"1"}}}' "$(with_c "$B/mcp")"
grep -q 'call next_step' "$out" && ok || bad "/mcp initialize has no instructions"

for w in start audit patterns update; do get "$B/skills/sistema-$w.zip"; done

echo "$B: pass=$pass fail=$fail (visit ID $C)"
[ "$fail" = 0 ]
