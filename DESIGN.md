# Design principles — michael-buttitta.github.io

First-principles doc. Every design change to this site is judged against this file.
If a change conflicts with it, either the change is wrong or this file gets updated
first, deliberately, in the same commit.

Owner direction (2026-12-24): "clean and professional site but also awesome design
and fun and warm and approachable."

## 1. Who this is for, in order

1. A hiring manager or collaborator deciding in 60 seconds whether Michael is
   credible, technical, and worth a conversation.
2. A curious visitor who stays to play with the exhibits.
3. Michael himself, as a public record of what he is learning.

If a design choice serves #2 but hurts #1, it loses. Fun never taxes credibility.

## 2. The four qualities, defined

- **Clean**: one idea per screen section, generous whitespace. Every visual
  element contributes to comprehension, hierarchy, personality, or delight.
  Remove elements that contribute to none of these. Atmosphere and visual
  rhythm are legitimate purposes.
- **Professional**: positioning and proof above the fold. Real numbers, real work,
  real computation. No stock imagery, no hype adjectives, no "passionate about."
- **Fun**: interactivity is the fun. Exhibits compute real things in the browser.
  Design frames them like a museum you can touch, it does not compete with them.
- **Warm and approachable**: human voice in copy, a real photo, plain language,
  an obvious way to make contact. A visitor should finish the homepage feeling
  they could message Michael.

## 3. Creative direction

The site should feel like a modern, interactive science museum built by someone
who works in strategic finance. Editorial typography, carefully composed
diagrams, subtle technical details, generous breathing room, and moments of
unexpected interactivity. Confident, intellectually curious, and human.

Every page feels intentionally composed. A visitor should recognize the site
from a screenshot without seeing Michael's name. That recognition comes from
signature elements used consistently, not from novelty per page:

- **The stack section**: silicon to intelligence, the organizing spine of the
  exhibits, visible in navigation and the knowledge map.
- **Real artifacts as hero material**: actual encodings, hashes, tokenizers,
  and model outputs set in mono type, instead of decorative graphics.
- **Exhibit numbering and progress**: a collection you explore, with honest
  state, like rooms in a museum.
- **Finance-meets-systems voice**: pricing, capacity, and unit economics treated
  with the same rigor as the technical exhibits. This combination is the brand.

Awesome, fun, and warm are specified, not hoped for: one delightful interactive
moment per major page, copy with a human pulse, and warmth carried by voice,
photography, and the paper ground. Each exhibit takes one accent from its subject.

## 4. Visual system

Grounded in what the site already uses. Tokens, not ad-hoc values.

### Color — light mode, Tar Heel blue (owner direction, 2026-12-25)
Michael prefers light mode, loves Tar Heel blue and blues generally, and wants
to avoid the vibe-coded look. The dark slate/teal system is superseded.
- Ground: warm paper `#faf7f2`, white `#ffffff` surfaces. Warmth is in the
  ground itself, not added decoration.
- Ink: Carolina navy `#13294b` primary text (13.6:1 on paper).
- Accent: Tar Heel blue `#4b9cd3` for large elements, rules, and highlights
  only. It is 3.0:1 on white, so never body text. Text-safe blues:
  `#1d4e79` (8.1:1 on paper), `#2a6fa1` (5.4:1 on white) for links.
- Pale blue wash `#d9eaf5` for panels and exhibit framing (navy on it: 11.8:1).
- Muted text `#5b6b7c` (5.1:1 on paper). Reserve warm amber `#b45309` for
  personal notes outside the interface.
- Home contrast checks: navy on white (14.52:1, also reversed), muted on
  white (5.47:1), link blue `#2a6fa1` on paper (5.06:1), `#1d4e79` on white
  (8.68:1, also reversed) and on wash (7.05:1). Tar Heel blue on paper is
  2.81:1, so it cannot be the only cue for a control or state.
- Keep chrome in the navy and Tar Heel blue system, including headings, links,
  buttons, focus rings, progress labels and card rules.
- White labels on the dark exhibit data series reach 6.75:1 on teal
  (`#08675e`), 7.24:1 on amber (`#854709`), 7.47:1 on rose (`#9e2642`),
  7.83:1 on violet (`#63418f`) and 7.23:1 on lime (`#406018`).
- Exhibit UI: focus blue `#2a6fa1` on wash reaches 4.38:1 and muted
  `#5b6b7c` reaches 4.44:1. Use these for marks only on wash. Use navy or
  link blue for text, including status details and diagram labels.
- On the white map, nodes at 85% opacity keep navy labels at 9.10:1 and
  link-blue glyphs at 5.84:1 on white or 4.89:1 on wash. Focus strokes
  reach 4.00:1 or 3.36:1 respectively and the nested progress ring 4.68:1.
  At 80% on white, focus and link-blue edges reach 3.63:1 and 5.12:1.
  At the same opacity, amber and rose plot points reach 4.53:1 and 4.92:1.
- Contrast floor: 4.5:1 body, 3:1 large/UI (WCAG AA). New pairings are
  computed and added here before use.
- Dark mode, if offered later, is a variant of this system, not the default.

### Exhibit signature colors

Use one signature hue inside each illustration or live diagram. Keep the shared
navy outlines, blue shadows and light surfaces. Define the token in the SVG
when loaded as an image, or on the diagram in CSS for inline SVGs. Token names
follow the IDs in `_data/exhibits.yml`.

| Exhibit | Token | Hue and reference | Contrast with navy |
| --- | --- | --- | --- |
| CPU | `--exhibit-cpu` | `#259463` circuit board green | 3.80:1 |
| Memory | `--exhibit-memory` | `#c47838` copper memory traces | 4.21:1 |
| GPU | `--exhibit-gpu` | `#76b900` NVIDIA green | 6.02:1 |
| Operating systems | `--exhibit-os` | `#50ae72` terminal phosphor green | 5.28:1 |
| Internet | `--exhibit-internet` | `#d45378` fiber optic test light pink | 3.67:1 |
| Cloud | `--exhibit-cloud` | `#439bd1` sky blue | 4.73:1 |
| Cryptography | `--exhibit-cryptography` | `#1196ae` cyan fingerprint ink | 4.15:1 |
| Blockchain | `--exhibit-blockchain` | `#828ca6` steel chain links | 4.32:1 |
| Bitcoin | `--exhibit-bitcoin` | `#f7931a` Bitcoin orange | 6.32:1 |
| AI | `--exhibit-ai` | `#e5ab2b` gold route on a map | 7.05:1 |
| Machine learning | `--exhibit-machine-learning` | `#d65b54` red error curve | 3.79:1 |
| Language models | `--exhibit-llm` | `#9064dc` violet attention weights | 3.49:1 |
| ChatGPT | `--exhibit-chatgpt` | `#10a37f` classic ChatGPT green | 4.54:1 |

On the homepage, green traces, cyan columns and violet connections contrast
with paper at 3.58:1, 3.28:1 and 3.90:1 respectively. Bitcoin orange reaches
only 2.15:1 on paper and 2.30:1 on white. Outline the coin and its symbol in
navy. Keep labels in blue and use shape or position to convey data independently
of color.

### Typography
- Fraunces for display headings, IBM Plex Sans for body, IBM Plex Mono for
  labels and data (owner-approved 2026-12-25). Inter, Georgia, and JetBrains
  Mono are defaults this site deliberately does not use.
- Type scale: Display 56-72px, H1 40-48px, H2 28-32px, H3 20-24px,
  body 17-18px, small 14px minimum. Headings earn size by hierarchy.
- Prose width 68ch. Line length 60-75 characters.

### Spacing and layout
- 8px spacing scale: 8, 16, 24, 32, 48, 64, 96. No off-scale margins.
- Page width 1200px. Exhibits may break wider for diagrams, prose may not.
- Border radius 8-12px. One radius family, no pill-shaped everything.
- Responsive: no horizontal scroll at 375px. Touch targets minimum 44px.

### Motion
- Frequency decides: high-frequency actions (hover, keyboard, repeated
  controls) get no animation or under 100ms. User-triggered moments get
  150-250ms. Nothing in the UI exceeds 300ms except a deliberate reveal.
- Custom easing only, never CSS defaults: strong ease-out
  cubic-bezier(0.23, 1, 0.32, 1) for entrances, ease-in-out
  cubic-bezier(0.77, 0, 0.175, 1) for on-screen movement. Never ease-in for UI,
  it feels sluggish at any duration.
- Buttons scale to 0.97 on press. Nothing animates from scale(0); entrances
  start at 0.95 or higher. Popovers grow from their trigger, not screen center.
- Animate transform and opacity only. One orchestrated moment per page beats
  scattered fade-ins; fade-up on every card is a generated-page tell.
- Motion explains state change or rewards interaction. It never decorates
  scroll position. Reduced-motion is respected; nothing essential is
  motion-only.

### Components
- Exhibit cards: title, one-line plain-language promise, what you can touch,
  consistent across all 13. Same anatomy every time.
- Every exhibit: one H1, one "Where this fits" section, working progress state
  that updates in place.
- Interactive controls must be keyboard-operable with visible focus and real
  labels. Canvas-only interaction needs a labeled alternative.

## 5. Content rules

- Lead with the strongest proof. The Copilot pricing/capacity story and a working
  demo belong together on Home, not buried on About.
- Every claim is checkable: numbers, dates, links to the work itself.
- Copy sounds like Michael talking, not a press release. Short sentences.
  No corporate jargon, no em dashes in his voice.
- Dates on anything that ages. "2023-now" with 2025 data is a defect.
- Nothing internal ships publicly by accident. If a file is a roadmap or note,
  it is excluded from the build.

## 6. Interaction rules

- Real computation over animation. If a demo can calculate, it calculates.
- State is honest: progress, completion, and counters reflect reality immediately,
  without reload, and completion states are reachable.
- Performance: exhibits load fast on a phone. Heavy assets are deferred.

## 7. What this site is not

- Not a blog-first site. Exhibits and proof lead, posts support.
- Not a dashboard. No Ant/Material/Fluent product-UI patterns.
- Not a design portfolio. Design serves credibility and play, in that order.

### Generic AI design, forbidden unless deliberately justified
- Excessive rounded cards and nested containers.
- Gradient text and glowing backgrounds.
- Decorative floating orbs and ambient particles.
- Unnecessary pills, badges, and icons.
- Identical three-column grids across every section.
- Oversized hero sections with little information.
- Excessive scroll-triggered animations.
- Generic startup landing page layouts.
- Accenting one word of a headline in italic or color. A common generated tell.
- Big number plus small label plus gradient accent as the default hero.
- Dark slate plus teal plus Inter, the default AI dev-site palette. Superseded
  by the light Tar Heel system above; do not drift back to it.

## 8. Visual verification

A successful build does not establish design quality. Before a visual change
is complete, render and inspect affected pages at 375px, 768px, and 1440px.
Review screenshots for hierarchy, alignment, density, whitespace, readability,
and consistency. Verify interactive states, keyboard path, and reduced motion.
Compare against the previous design and against section 3: would this page be
recognizable without the name on it?

## 9. Review checklist for any change

1. Does it help the 60-second credibility read?
2. Does it use tokens and the 8px scale, or introduce one-off values?
3. Contrast pairings approved, keyboard, focus, 375px, reduced motion: checked?
4. Is every claim dated and checkable?
5. Would Michael say this copy out loud?
6. Screenshots at 375/768/1440 inspected, not just a passing build?

References adapted, not adopted wholesale: Atlassian spacing scale, IBM Carbon
tokens, Apple HIG accessibility, Anthropic frontend-design (ground design in
subject matter, structure encodes information), Emil Kowalski motion rules
(frequency, easing, press feedback). Read as references Dec 25, 2026;
nothing third-party installed, per owner rule. Material, Fluent, and Ant are the wrong genre
for an editorial exhibit site.

## Direction update (Dec 25, 2026, Michael's call)
Exhibits demoted, not killed. Site center of gravity shifts from
"interactive science museum" to real-world projects and writing:
- Front door: projects with problem / build / result (liquidity tracker,
  token cost model, board deck system, owner dashboard).
- Writing: weekly build logs, what broke, what was learned.
- Exhibits: one "interactive explainers" section, supporting evidence.
Audience: hiring managers and SMB owners who ask "can he solve my problem,"
not curious visitors learning how a CPU works. Palette, type, motion,
and performance rules unchanged.
