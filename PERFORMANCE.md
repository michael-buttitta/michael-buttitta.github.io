# Performance principles

Separate from DESIGN.md (front-end look and feel). This doc owns speed:
budgets, measurement, and the rule that a speed claim needs a number.

## Budgets
- Homepage total transfer: under 500 KB compressed, fonts included.
- Largest contentful paint: under 1.5s on a mid-tier phone, 4G.
- Interaction response: under 100ms from input to visible change.
  The SHA-256 hero demo recomputes on every keystroke; it must stay
  imperceptible. Measure before adding heavier demos.
- Exhibit pages: interactive demo usable within 2s of navigation.
- No third-party scripts. Fonts self-hosted. Images sized to display.

## Rules
- Name the click and the time limit before optimizing (Boris Cherny habit).
- Every optimization states before/after measured numbers, same conditions.
- A budget breach blocks the change, same as the design gate.
- Prefer deleting weight over compressing it: fewer fonts, smaller SVGs,
  no framework for what vanilla JS does.

## Measurement
- Local: build, serve, measure transfer sizes from _site.
- Check script: tools/check-performance.sh (asset budgets).
- Re-measure after any homepage or exhibit change, record in trace log.
