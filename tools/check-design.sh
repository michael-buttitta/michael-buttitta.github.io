#!/bin/bash
# Static checks complement the browser contrast and layout review in DESIGN.md.
set -u
fail=0
[ -s DESIGN.md ] || { echo "FAIL: DESIGN.md missing"; fail=1; }

exhibits=(assets/css/{exhibit,knowledge-nav}.css)
for tab in _tabs/*.html; do
  exhibits+=("assets/css/$(basename "$tab" .html).css")
done
for css in assets/css/{site,home}.css "${exhibits[@]}"; do
  [ -s "$css" ] || { echo "FAIL: missing or empty $css"; fail=1; }
done

# Check styles, including imports and custom properties. In markup, match
# font usage only so words in prose (e.g. the country Georgia) stay legal.
banned='\b(Inter|Georgia|JetBrains([ +_-]?Mono)?)\b'
if grep -rinE "$banned" assets/css; then
  echo "FAIL: banned font in stylesheets"; fail=1
elif [ "$?" -ne 1 ]; then
  fail=1
fi
if grep -rinE "(font(-family)?|--[a-z-]+|family|face)[[:space:]]*[:=][^;<>]*$banned" _tabs _layouts; then
  echo "FAIL: banned font in tab or layout"; fail=1
elif [ "$?" -ne 1 ]; then
  fail=1
fi

# Exhibit UI uses shared tokens. Literal colors belong to diagram and data
# tokens only. Check explicit text/background pairs within each rule.
awk '
  BEGIN { RS = "}" }
  {
    rule = tolower($0)
    sub(/^.*\{/, "", rule)
    gsub(/--(exhibit|series)-[a-z-]+:[[:space:]]*#[0-9a-f]+/, "", rule)
    if (rule ~ /#[0-9a-f]{3,8}|(rgb|hsl)a?\(/) {
      print "FAIL: literal exhibit color in " FILENAME ": " $0 "}"
      fail = 1
    }
    gsub(/[[:space:]]/, "", rule)
    if (rule ~ /(^|;)color:(transparent|var\(--blue\))/ ||
        (rule ~ /(^|;)background(-color)?:var\(--(ink|link|focus|tok|series-)/ &&
         rule ~ /(^|;)color:var\(--(ink|link|focus|muted)\)/)) {
      print "FAIL: unsafe exhibit text color in " FILENAME ": " $0 "}"
      fail = 1
    }
  }
  END { exit fail }
' "${exhibits[@]}" || fail=1

shots="$HOME/workspace/codex-setup/site-prototype"
for shot in home-{375,768,1440} exhibit-{bitcoin,llm,cpu,map}-768; do
  [ -s "$shots/$shot.png" ] || { echo "FAIL: screenshot $shot missing"; fail=1; }
done
[ "$fail" -eq 0 ] && echo "design gate: PASS"
exit "$fail"
