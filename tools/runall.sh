#!/bin/sh
# Runs all headless jsc tests (about 2 minutes). Usage: sh tools/runall.sh
cd "$(dirname "$0")/.." || exit 1
fail=0
for t in tools/tests/*.js; do
  case "$t" in *07b_*) continue;; esac   # slow boss-bot benchmark, run manually
  if python3 tools/run.py "$t" > /tmp/slangen_test.txt 2>&1 && grep -q "ALL OK" /tmp/slangen_test.txt; then echo "ok   $t"; else echo "FAIL $t"; cat /tmp/slangen_test.txt; fail=1; fi
done
exit $fail
