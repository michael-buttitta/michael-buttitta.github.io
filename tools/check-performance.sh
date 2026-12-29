#!/bin/bash
# Performance gate: homepage asset budgets from PERFORMANCE.md.
set -u; fail=0
total=$(du -cb assets/css/site.css assets/js/menu.js assets/css/home.css assets/js/home.js assets/fonts assets/img/cpu.svg assets/img/bitcoin.svg assets/img/llm.svg 2>/dev/null | tail -1 | cut -f1)
echo "homepage assets: $((total/1024)) KB (budget 500 KB)"
[ "$total" -gt 512000 ] && { echo "FAIL: over budget"; fail=1; }
grep -rqE "src=\"https?://" _layouts/home.html _includes/head.html _includes/masthead.html && { echo "FAIL: third-party script"; fail=1; }
[ $fail -eq 0 ] && echo "performance gate: PASS"
exit $fail
