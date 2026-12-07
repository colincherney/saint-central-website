---
name: Saint Central
description: A modern Book of Hours on night vellum, for an app of anonymous prayer.
colors:
  night: "#14182a"
  night-deep: "#0e1120"
  lapis: "#1a2142"
  surface: "#1c2238"
  ink: "#f4ead5"
  ink-soft: "#cbc5d4"
  ink-faint: "#a29db2"
  peach: "#f5cba2"
  peach-hi: "#ffdfbd"
  peach-line: "#f5cba266"
  peach-wash: "#f5cba214"
  on-peach: "#1d1b2b"
  gold: "#e9bd73"
  gold-hi: "#fbe7b1"
  gold-shade: "#7d5a29"
  candle-amber: "#f9a91c"
  rule: "#f4ead51f"
  rule-strong: "#f4ead533"
  rule-gold: "#e9bd7352"
  rule-gold-faint: "#e9bd7324"
typography:
  display:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(2.875rem, 6.4vw + .25rem, 6rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(2.5rem, 4.4vw, 4.125rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.018em"
  title:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(1.625rem, 2.2vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Alegreya Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  gloss:
    fontFamily: "Alegreya Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  rubric:
    fontFamily: "Alegreya SC, Georgia, serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.04em"
  interface:
    fontFamily: "Alegreya Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.01em"
rounded:
  slip: "6px"
  focus: "6px"
  arch: "9999px 9999px 4px 4px"
  pill: "999px"
spacing:
  shell: "min(1232px, 100% - 2 * clamp(20px, 5vw, 72px))"
  margin-col: "272px"
  gutter: "88px"
  section: "clamp(104px, 12vw, 176px)"
  stack-sm: "14px"
  stack-md: "24px"
  stack-lg: "40px"
  block-gap: "80px"
components:
  button-primary:
    backgroundColor: "{colors.peach}"
    textColor: "{colors.on-peach}"
    typography: "{typography.interface}"
    rounded: "{rounded.pill}"
    padding: "0 24px 0 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.peach-hi}"
    textColor: "{colors.on-peach}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.peach}"
    typography: "{typography.interface}"
    rounded: "{rounded.pill}"
    padding: "0 24px 0 28px"
    height: "56px"
  button-secondary-hover:
    backgroundColor: "{colors.peach-wash}"
    textColor: "{colors.peach}"
  button-soon:
    backgroundColor: "transparent"
    textColor: "{colors.ink-faint}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "56px"
  head-download:
    backgroundColor: "transparent"
    textColor: "{colors.peach}"
    rounded: "{rounded.pill}"
    padding: "0 18px 0 20px"
    height: "44px"
  slip-button:
    backgroundColor: "transparent"
    textColor: "{colors.peach}"
    rounded: "{rounded.pill}"
    padding: "0 18px 0 14px"
    height: "44px"
  slip-button-pressed:
    backgroundColor: "{colors.peach}"
    textColor: "{colors.on-peach}"
  prayer-slip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slip}"
    padding: "20px 20px 16px"
  gloss-label:
    textColor: "{colors.peach}"
    typography: "{typography.rubric}"
  vault:
    backgroundColor: "{colors.lapis}"
    textColor: "{colors.ink}"
    padding: "clamp(88px, 10vw, 136px) 24px"
---

# Design System: Saint Central

## Overview

**Creative North Star: "The Book of Hours on Night Vellum"**

Every page is a recto leaf from a modern Book of Hours written in gold on blue-black vellum, like the Black Hours manuscripts. The layout is manuscript grammar, not landing-page grammar: a text block on the left, an outer margin column of glosses on the right, one vertical gold rule between them with a star bead where each section begins, a running head at the top and a colophon at the foot. Headlines open on gilded versals, key phrases are set in peach rubric, pictures sit in arch-topped miniatures on a star-diapered lapis ground, and the companions Pip and Feather appear as marginal drolleries.

The mood is quiet, warm, and small-scale. Density is low; sections are separated by a tall vertical rhythm and hairline ruling rather than by panels or color blocks. Depth comes from light (candle-amber glows, raised gold) rather than from stacked cards. The system is dark only: the night ground is the vellum and nothing ever inverts it.

One superfamily carries all text: Alegreya for display and reading, Alegreya SC for rubrics, Alegreya Sans for interface text. Motion is candlelight: a flame that flickers, gold that catches a sheen once, an incipit that rises out of a soft blur, and scroll-linked drift that never hides content.

**Key Characteristics:**
- Two-column leaf: text block plus a 272px margin column, divided by a gold hairline.
- Night vellum ground, cream ink, peach rubric for action, gold for gilding.
- Alegreya superfamily only; small caps for every label.
- Arch-topped miniature frames with a star diaper and an inset night border.
- Hairlines and double rules for structure; shadows only under objects that sit on the page.
- Candle motion: flicker, breathe, sheen, rise; nothing starts invisible.

## Colors

A night-blue vellum lit by candle: cool, near-black blues underneath, warm cream, peach and gold on top.

### Primary
- **Rubric Peach** (peach): the action and rubric color. Primary button fill, secondary button text and outline, links, the rubric phrase in the headline, every small-caps label in the margin, the focus ring, text selection, and glyph accents beside notes. Peach Hi is its hover state; Peach Line (40% peach) outlines secondary pills and underlines links; Peach Wash (8% peach) is the hover fill for outlined controls. On Peach (a violet near-black) is the only text color allowed on a peach fill.

### Secondary
- **Leaf Gold** (gold): gilding, never action. The vertical margin rule and section beads, double rules under the running head and over the colophon, miniature frame borders, the star diaper, the scripture citation in the vault, deletion step numerals, list markers, and litany stars. Gold Hi is the face of the gilded versal; Gold Shade is the tooled edge beneath raised gold.

### Tertiary
- **Candle Amber** (candle-amber): light, not paint. Used only at 6-15% alpha in radial glows: the sky, behind the initial's flame, at the foot of the miniature, in the vault, and behind the closing candle. Never a fill or text color.

### Neutral
- **Night Vellum** (night): the page ground, the phone screen, and the inset border inside every arch frame. Also the browser theme color.
- **Night Deep** (night-deep): scrollbar track and the darkest under-ground.
- **Lapis** (lapis): the ground of gilded initials, miniature arches and the scripture vault band.
- **Slip Surface** (surface): raised paper objects such as the prayer slip and phone controls.
- **Cream Ink** (ink): headings and primary reading text.
- **Soft Ink** (ink-soft): ledes, litany and FAQ answers, nav links.
- **Faint Ink** (ink-faint): gloss text, captions, notes, the "coming soon" state.
- **Scribe's Ruling** (rule, rule-strong): cream hairlines at 12% and 20% for list ruling and slip borders. **Gold Ruling** (rule-gold, rule-gold-faint) for structural rules and the second line of a double rule.

### Named Rules
**The Rubric Rule.** Peach means "act or read this first": buttons, links, labels, the rubric phrase. Gold means "gilded": rules, frames, initials, numerals, citations. A gold button or a peach frame breaks the manuscript.

**The Night Vellum Rule.** The ground is always Night Vellum (#14182a) with `color-scheme: dark`. No light sections, no white cards; contrast bands use Lapis, never a lighter neutral.

**The Candlelight Rule.** Warm light enters only as low-alpha Candle Amber radial glows. It is never a flat fill.

## Typography

**Display Font:** Alegreya (with Georgia, serif)
**Body Font:** Alegreya Sans (with Segoe UI, system-ui, sans-serif)
**Label Font:** Alegreya SC (small caps, weights 500 and 700)

**Character:** A calligraphic humanist serif with its own small caps and sans: one hand writing the whole book, so display, rubric and interface never fight.

### Hierarchy
- **Display** (Alegreya 500, clamp 2.875rem to 6rem, line-height 1.04, -0.022em): the single page headline, opened by the illuminated initial; one phrase may be set in peach rubric.
- **Headline** (Alegreya 500, clamp 2.5rem to 4.125rem, 1.05, -0.018em): section headings, max 780px wide, opened by a versal. The closing heading scales up to 5rem; deletion cards scale down to 2.25rem.
- **Title** (Alegreya 500, clamp 1.625rem to 2rem, 1.15): litany items and plate captions (plates go to 3rem). FAQ and legal summaries use Alegreya 500 at clamp 1.25rem to 1.5rem, 1.3.
- **Lede** (Alegreya 400, 1.3125rem, 1.55, Soft Ink): the serif paragraph under a heading, max 38-42ch; the incipit lede rises to 1.5rem at 34ch.
- **Body** (Alegreya Sans 400, 18px, 1.6; 17px under 640px): reading text. Long-form answers and legal text at 17px, 1.65-1.7, max 66-68ch.
- **Gloss** (Alegreya Sans 400, 15px, 1.55, Faint Ink): margin-column notes.
- **Rubric** (Alegreya SC 500, 14-18px, 0.03-0.12em tracking, never uppercased): labels, captions, notes, the colophon set line. Peach in the margin; Faint Ink on the prayer slip and drolleries; Gold and 0.12em for the scripture citation.
- **Interface** (Alegreya Sans 700, 15-16px, 1.2): buttons, pills, back-to-top.

### Named Rules
**The Versal Rule.** Every section headline opens with a versal: its first letter floated, 1.5em, weight 700, Gold Hi on a diapered Lapis ground inside a 3px double gold border. The page's first headline uses the full illuminated SVG initial instead. One versal per heading, never on body text.

**The Small Caps Rule.** Labels are true small caps from Alegreya SC with light tracking. Never fake them with uppercase plus letter-spacing.

**The Serif Speaks, the Sans Works Rule.** Anything read as prose or heading is Alegreya; anything operated (buttons, nav, counts) is Alegreya Sans.

## Layout

The page is built on one grid, the leaf: a centered shell (max 1232px, side margins clamp 20-72px) split into a fluid text block and a 272px margin column with an 88px gutter. A 1px gold rule (Gold Ruling at 60% opacity) runs down the gutter's center; a second cream hairline runs 40px outside the shell's left edge. Each section after the incipit carries a 21px gold star bead on that rule, aligned with its heading.

Margin glosses are sticky at 40px from the top on desktop. Sections are separated by a vertical rhythm of clamp(104px, 12vw, 176px); blocks inside a section start 80px below the section head. Smaller stacks use 14, 24 and 40px. The scripture vault is the one full-bleed band and breaks the leaf deliberately.

The hero (incipit) fills the first viewport up to 960px tall, text block centered vertically, the prayer slip and a drollery in the margin. The app section pairs a 400px arched miniature with the litany; the bestiary pairs two arched plates at 7:5 with the second dropped by up to 152px.

Responsive: at 1140px the margin column narrows to 196px and the gutter to 56px. At 900px the leaf collapses to one column, the rules and beads disappear, glosses lose stickiness and gain a top hairline, and the section rhythm tightens to clamp(88px, 16vw, 120px). At 640px body drops to 17px and the hero and closing actions stack to full width (max 360px). At 380px the phone miniature shrinks to 92%.

**The One Leaf Rule.** New sections are a `leaf`: text block left, gloss right. Secondary information belongs in the margin, not in a third column or a sidebar card.

## Elevation & Depth

The system is flat paper lit by candle. Structure comes from hairlines, double rules and tonal grounds (Night, Lapis, Surface); real shadows appear only under objects that sit on the leaf (the prayer slip, the arch frames, the phone, the peach button). Shadows are long, soft and deep, with a strong negative spread so they read as a cast pool, never a halo.

### Shadow Vocabulary
- **Button glow** (`box-shadow: inset 0 1px 0 #fff7, 0 14px 32px -16px #f5cba299`): the primary pill; hover deepens to `inset 0 1px 0 #fff9, 0 18px 40px -16px #f5cba2b3`.
- **Slip cast** (`box-shadow: 0 30px 50px -32px #000d, 0 1px 0 #f4ead514 inset`): the prayer slip on the margin.
- **Arch frame** (`box-shadow: inset 0 0 0 10px var(--night), inset 0 0 0 11px #e9bd7347, 0 50px 90px -50px #000`): miniatures and plates; the inset night band plus a gold hairline makes the tooled frame. At 640px the band is 7px.
- **Device** (`box-shadow: inset 0 0 0 1.5px #5d5f70, 0 0 0 3px #222637, 0 60px 90px -36px #000, 0 24px 40px -28px #000c`): the phone only.
- **Raised gold** (`text-shadow: 0 1px 0 #7d5a29, 0 3px 10px #0007`): versals only.

### Named Rules
**The Hairline Before Shadow Rule.** Lists, FAQs, legal items, deletion cards, the running head and the colophon are separated by 1px rules, never by raised cards. The double rule (gold line, then a faint gold line 5px away) marks the head and foot of a leaf and the top of a deletion card.

## Shapes

Two silhouettes carry the world: the pill and the arch. Every action is a full pill (999px). Every picture frame is an arch (fully round top, 4px foot corners) with a 1px Gold Ruling border. Paper objects such as the prayer slip have a barely-softened 6px corner. Circles are used for the FAQ expand control (34px), deletion step numerals (30px) and the section bead. Everything else is square-edged and defined by rules, not boxes.

## Components

### Buttons
Soft, warm, unhurried pills.
- **Shape:** full pill (999px), 56px tall, 12px gap to a trailing 18px arrow glyph.
- **Primary:** peach fill, On Peach text, Alegreya Sans 700 16px, padding 0 24px 0 28px, button glow shadow.
- **Hover / Focus:** hover (pointer devices only) lifts to Peach Hi with a deeper glow and nudges the arrow 2px up-right over 0.5s on the ease-out curve; press scales to 0.98. Focus is a 2px peach outline, 4px offset, 6px radius, site-wide.
- **Secondary:** transparent with a 1px Peach Line border and peach text; hover fills Peach Wash.
- **Coming soon:** a dashed 1px cream-alpha border, Faint Ink, weight 500, no cursor; a span, not a link.
- **Header pill:** 44px tall, 15px, inset 1px Peach Line ring, arrow nudges down 2px on hover.

### Prayer Slip (signature)
A ruled paper slip in the margin holding an anonymous request: Surface gradient, 1px Rule Strong border, 6px corners, slip cast shadow. A small-caps Faint Ink label with a peach glyph, the request in Alegreya 19px on 28px ruled lines, and a foot (hairline above) with a tabular count and a 44px peach outline pill. Pressing it fills the pill peach, lifts a gold spark 36px while rotating 60 degrees, and rolls the count up.

### Arched Miniature and Plates (signature)
Arch-topped frames on Lapis with a 28px gold star diaper and an amber glow at the foot. The miniature frames the phone replica of the app's Pray screen; bestiary plates (4:5) frame Pip on a green ground and Feather on a russet ground, captioned by an Alegreya headline, Soft Ink line and peach rubric label.

### Litany, FAQ and Legal Lists
Ruled lists, not cards. Litany items: 34px block padding, title, Soft Ink text at 40ch, then a peach small-caps note led by a gold star. FAQ and legal disclosures: `<details>` with a serif summary, a 34px circular peach expand control whose vertical stroke rotates away when open, and content that eases open (0.55s block-size) where `::details-content` is supported.

### Navigation
The running head: 88px tall (76px mobile), brand in Alegreya SC 20px with the candle, nav links in Soft Ink 16px at 36px gaps turning peach on hover, the header pill in the margin column; a gold double rule underneath. The colophon mirrors it with the double rule on top. Links in running text are peach with a 40% peach underline offset 4px that goes solid on hover.

### Vault
The one full-bleed band: Lapis with an amber center glow, a drifting 28px star diaper, gold double rules top and bottom, the scripture centered in Alegreya 500 up to 3.875rem at 18ch, and a gold small-caps citation flanked by 44px gold hairlines.

### Drollery
A companion (Pip or Feather, 92px) standing on a Gold Ruling line with a Faint Ink small-caps caption beside it. Lives only in the margin column.

## Do's and Don'ts

### Do:
- **Do** build every new section as a leaf: text block, 88px gutter with the gold rule, 272px gloss column.
- **Do** open each section headline with the gold versal, and keep the illuminated SVG initial for the page's single display headline.
- **Do** set labels in Alegreya SC 500 with 0.03-0.05em tracking, peach in the margin.
- **Do** keep every action a 999px pill in peach, and every picture in an arch frame with the inset night band and gold hairline.
- **Do** separate list items with 1px Scribe's Ruling hairlines and mark leaf heads and feet with the gold double rule.
- **Do** use the ease-out curve `cubic-bezier(.16, 1, .3, 1)` for movement and start entrances from at least 0.6 opacity; honor `prefers-reduced-motion` by removing all animation and transition.
- **Do** gate hover effects behind `@media (hover: hover)`.

### Don't:
- **Don't** use gold for buttons or links, or peach for frames and rules (The Rubric Rule).
- **Don't** introduce a light section, a white card, or any ground lighter than Slip Surface.
- **Don't** set headings in Alegreya Sans or labels in uppercase with letter-spacing.
- **Don't** box lists into shadowed cards; ruling does that job.
- **Don't** put a label above a section headline; rubric labels sit in the margin or after the heading they describe.
- **Don't** let anything start fully hidden on load or scroll; content must read without motion.
- **Don't** use Candle Amber as a solid fill; it only glows.
