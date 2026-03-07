# Stage — Brand Strategy Deck
## Slide-by-Slide Content Map v1.1
### Template · Content · Hierarchy · Discovery Mapping

---

## HOW THIS WORKS

The Brand Strategy Deck has two distinct layers:

**Layer 1 — The Template (Fixed)**
Every founder gets the same deck structure. The layout, the visual hierarchy, the number of slides, the slide order, the typography system, the color palette — all fixed. This is the Stage design system. It never changes.

**Layer 2 — The Content (Dynamic)**
Every founder gets different content inside those slides. The AI fills in the template using the founder's discovery answers. One answer can power multiple slides. One slide can draw from multiple answers.

> **Key principle:** The template is the product's design. The content is the product's intelligence. Your developer builds the template once. The AI fills it every time.

---

## ANSWER → SLIDE MAPPING

Some answers are rich enough to power 2, 3, or even 4 slides simultaneously. The AI uses the same answer differently depending on which section of the framework it's filling.

| Discovery Answer | Powers Slides |
|---|---|
| Business name (Q1) | 01 Cover · 02 Hello · 14 Closing |
| One-sentence description (Q2) | 02 Hello · 03 Mission · 10 Messaging |
| Industry & niche (Q3) | 07 Audience · 09 Positioning · 05 Unspoken Truth |
| Market & customer type (Q4) | 07 Audience · 09 Positioning |
| Stage of business (Q5) | 02 Hello · 07 Audience |
| Ideal customer as a person (Q6) | 07 Audience · 08 Problems · 10 Messaging |
| Main problem solved (Q7) | 03 Mission · 05 Unspoken Truth · 08 Problems · 10 Messaging |
| Current alternatives (Q8) | 05 Unspoken Truth · 08 Problems · 09 Positioning |
| Competitors & admired brands (Q9) | 05 Unspoken Truth · 09 Positioning · 11 Tone of Voice |
| What to avoid (Q10) | 05 Unspoken Truth · 09 Positioning · 11 Tone of Voice |
| The deeper why (Q11) | 03 Mission · 04 Vision · 06 Values |
| 3-year vision (Q12) | 04 Vision · 09 Positioning |
| The one thing (Q13) | 04 Vision · 09 Positioning · 10 Messaging |
| Stage 2 — Purpose depth | 03 Mission · 06 Values |
| Stage 2 — Audience depth | 07 Audience · 08 Problems · 10 Messaging |
| Stage 2 — Personality | 11 Tone of Voice · 12 Archetype |
| Stage 2 — Values | 06 Values |
| Stage 2 — Voice | 11 Tone of Voice · 12 Archetype |
| Stage 2 — Visual direction | 13 Design Direction |
| Stage 2 — Positioning | 09 Positioning · 05 Unspoken Truth |
| Stage 2 — Messaging | 10 Messaging |
| Stage 2 — Market reality | 05 Unspoken Truth · 08 Problems |
| Stage 2 — Origin/Story | 02 Hello · 03 Mission |

---

## THE TEMPLATE SYSTEM

### Fixed Design Tokens (Never Change Per Founder)

```
TYPOGRAPHY
  Display:  Bebas Neue — all headlines, slide numbers, titles
  Body:     DM Sans — descriptions, labels, body copy
  Serif:    DM Serif Display — pull quotes, italic statements

COLORS
  --ink:     #0D1F0F   Dark background (primary)
  --forest:  #1A3D1C   Secondary dark (panels, cards)
  --sage:    #2E6B31   Mid green (accents, borders)
  --lime:    [Brand accent]  Primary accent
  --cream:   #F2EDE4   Light background
  --sand:    #E8E0D0   Secondary light

LAYOUTS (6 reusable templates)
  A — Full Bleed Dark       Single panel, dark bg
  B — Full Bleed Light      Single panel, cream bg
  C — Full Bleed Accent     Single panel, accent color bg
  D — Two-Column Split      Left dark / Right light
  E — Two-Column Split      Left accent / Right light
  F — Grid (2x2 or 3-col)  Multi-cell grid layout

SPACING
  Outer padding:    80px all sides
  Inner grid gap:   48px
  Section gap:      32px
  Label to title:   20px
  Title to body:    32px

FIXED ELEMENTS PER SLIDE
  — Section label (small caps, 11px, 3px letter-spacing)
  — Slide number (Bebas, decorative, low opacity)
  — Accent line divider before section label
```

### Fixed Slide Order (Never Changes)

```
01  Cover
02  Hello / Brand Introduction
03  Brand Mission
04  Brand Vision
05  Unspoken Truth
06  Brand Values
07  Audience Persona
08  The Problem
09  Brand Positioning
10  Brand Messaging
11  Tone of Voice
12  Brand Archetype
13  Design Direction
14  Closing
```

---

## SLIDE-BY-SLIDE DOCUMENTATION

---

### SLIDE 01 — COVER

#### Template (Fixed)
```
LAYOUT: A — Full Bleed Dark
BACKGROUND: --ink
STRUCTURE:
  — Top-left: tag label with line divider
  — Center/Lower: large display title block (2 lines)
  — Bottom bar: description left / version number right
  — Decorative: radial gradient top-right corner
  — Decorative: giant faded number bottom-right
GRID: Single column, content bottom-aligned
```

#### Content Slots (Dynamic — AI Fills)
```
[TAG_LABEL]     → "[Business Name] · Brand Strategy Presentation"
[LINE_1]        → Business name in display type
[LINE_2]        → "BRAND STRATEGY" (fixed label)
[DESCRIPTION]   → "This is the [Business Name] brand strategy
                   presentation. Designed to bring the
                   [Business Name] brand to life."
[VERSION]       → "01.01" (auto-generated)
```

#### Hierarchy
1. Business name — largest element, display font
2. "BRAND STRATEGY" — secondary title
3. Version number — bottom right, faded decorative
4. Description — bottom left, muted body
5. Tag label — top, small caps

#### Discovery Questions That Power This Slide
> **Primary source: Q1 only**

- **Q1 (Stage 1):** *"What's the name of your business? Or if you're still deciding, what are you working with for now?"*
  → Powers: `[LINE_1]`, `[TAG_LABEL]`, `[DESCRIPTION]`

---

### SLIDE 02 — HELLO, WE ARE [BRAND]

#### Template (Fixed)
```
LAYOUT: D — Two-Column Split (50/50)
LEFT PANEL: --forest background
  — Top: slide number (faded)
  — Center: large greeting display type
  — Bottom: founding context line (small, muted)
RIGHT PANEL: --cream background
  — Top: section label
  — Center: pull quote (italic serif, large)
  — Body: 2–3 sentence intro paragraph
  — Bottom: 3 stat blocks separated by top border
GRID: Equal columns, full height
```

#### Content Slots (Dynamic — AI Fills)
```
[GREETING]        → "HELLO, WE ARE [BUSINESS NAME]."
[PULL_QUOTE]      → Emotional origin statement
[INTRO_PARA]      → 2–3 sentence brand introduction
[STAT_1_NUM]      → Key founding or product metric
[STAT_1_LABEL]    → Label for stat 1
[STAT_2_NUM]      → Core differentiator metric
[STAT_2_LABEL]    → Label for stat 2
[STAT_3_NUM]      → Third proof point
[STAT_3_LABEL]    → Label for stat 3
[FOUNDING_LINE]   → "Founded by [who]. Built from [context]."
```

#### Hierarchy
1. Brand name greeting — left panel, dominant display
2. Pull quote — right panel, italic serif, large
3. Intro paragraph — right panel, body
4. 3 stat blocks — bottom row, equal visual weight
5. Founding context line — left bottom, muted small

#### Discovery Questions That Power This Slide
> **Multi-source: Q1, Q2, Q5 + Stage 2 Origin**
> Q2 also powers Slides 03, 10 · Q5 also powers Slide 07

- **Q1 (Stage 1):** *"What's the name of your business?"*
  → Powers: `[GREETING]`, `[FOUNDING_LINE]`
  → Also used in: **Slide 01** (Cover), **Slide 14** (Closing)

- **Q2 (Stage 1):** *"Describe what your business does in one sentence."*
  → Powers: `[INTRO_PARA]`
  → Also used in: **Slide 03** (Mission), **Slide 10** (Messaging)

- **Q5 (Stage 1):** *"Where are you right now — pre-launch, just launched, or operating?"*
  → Powers: `[STAT blocks]`, `[FOUNDING_LINE]`
  → Also used in: **Slide 07** (Audience)

- **Stage 2 — Origin:** *"Why did you really start this? What's the personal or emotional reason this exists?"*
  → Powers: `[PULL_QUOTE]`
  → Also used in: **Slide 03** (Mission), **Slide 06** (Values)

---

### SLIDE 03 — BRAND MISSION

#### Template (Fixed)
```
LAYOUT: C — Full Bleed Accent (green)
BACKGROUND: --sage
STRUCTURE:
  — Top row: slide number left / section label right
  — Lower third: display headline (2 lines)
  — Below headline: mission statement (large body)
  — Bottom row: supporting description left / decorative number right
GRID: Single column, content bottom-weighted
```

#### Content Slots (Dynamic — AI Fills)
```
[SECTION_LABEL]   → "Brand Mission" (fixed label)
[HEADLINE]        → "BRAND MISSION" (fixed label)
[MISSION_STMT]    → 1–2 sentences. Action-oriented.
                    Formula: "We help [audience] [do what] —
                    then turn that into [outcome]."
[SUPPORT_DESC]    → 2–3 sentences. How the mission is delivered.
```

#### Hierarchy
1. "BRAND MISSION" — display title, dominant
2. Mission statement — large body, high contrast white
3. Supporting description — smaller, muted white
4. Section label — small caps, top
5. Decorative number — background, very faded

#### Discovery Questions That Power This Slide
> **Multi-source: Q2, Q7, Q11 + Stage 2 Mission + Stage 2 Purpose**
> Q2 also powers Slides 02, 10 · Q7 also powers Slides 05, 08, 10 · Q11 also powers Slides 04, 06

- **Q2 (Stage 1):** *"Describe what your business does in one sentence."*
  → Powers: `[MISSION_STMT]` core action
  → Also used in: **Slide 02** (Hello), **Slide 10** (Messaging)

- **Q7 (Stage 1):** *"What is the main problem you solve for them?"*
  → Powers: `[MISSION_STMT]` problem framing, `[SUPPORT_DESC]`
  → Also used in: **Slide 05** (Unspoken Truth), **Slide 08** (Problems), **Slide 10** (Messaging)

- **Q11 (Stage 1):** *"Why did you really start this — beyond making money?"*
  → Powers: `[SUPPORT_DESC]` emotional layer
  → Also used in: **Slide 04** (Vision), **Slide 06** (Values)

- **Stage 2 — Mission:** *"What do you do every single day that moves toward your vision? If you stripped away everything except your core daily action — what would be left?"*
  → Powers: `[MISSION_STMT]` specificity

- **Stage 2 — Purpose:** *"What would it mean to the people you serve if [Brand Name] didn't exist?"*
  → Powers: `[SUPPORT_DESC]` impact layer
  → Also used in: **Slide 06** (Values)

---

### SLIDE 04 — BRAND VISION

#### Template (Fixed)
```
LAYOUT: D — Two-Column Split (55% / 45%)
LEFT PANEL: --ink background
  — Top: slide number
  — Center: large display headline (2 lines)
  — Bottom: decorative large number (very faded)
RIGHT PANEL: --sand background
  — Top: section label
  — Center: vision statement (italic serif, large)
  — Body: supporting description paragraph
  — Bottom: thematic tag line with colored accent bar above
GRID: Asymmetric columns, full height
```

#### Content Slots (Dynamic — AI Fills)
```
[HEADLINE]        → "BRAND VISION" (fixed label)
[SECTION_LABEL]   → "Brand Vision" (fixed label)
[VISION_STMT]     → 2–3 sentences in italic serif.
                    Formula: "A world where [aspiration] —
                    where [gap closed] is no longer [barrier]."
[SUPPORT_DESC]    → 1–2 sentences. What changes for audience
                    when vision is achieved.
[THEMATIC_TAG]    → 3–5 word phrase. All caps.
                    e.g. "DEMOCRATIZING EXPERTISE"
```

#### Hierarchy
1. "BRAND VISION" — left panel, display, dominant
2. Vision statement — right panel, italic serif, large
3. Supporting description — right panel, body
4. Thematic tag — right panel bottom, bold small caps
5. Decorative number — left panel, background

#### Discovery Questions That Power This Slide
> **Multi-source: Q11, Q12, Q13 + Stage 2 Vision**
> Q11 also powers Slides 03, 06 · Q12 also powers Slide 09 · Q13 also powers Slides 09, 10

- **Q11 (Stage 1):** *"Why did you really start this — beyond making money?"*
  → Powers: `[VISION_STMT]` emotional foundation
  → Also used in: **Slide 03** (Mission), **Slide 06** (Values)

- **Q12 (Stage 1):** *"Where do you want this brand to be in 3 years?"*
  → Powers: `[VISION_STMT]` future state, `[THEMATIC_TAG]`
  → Also used in: **Slide 09** (Positioning)

- **Q13 (Stage 1):** *"If your brand could only ever be known for one thing?"*
  → Powers: `[THEMATIC_TAG]`, `[VISION_STMT]` core idea
  → Also used in: **Slide 09** (Positioning), **Slide 10** (Messaging)

- **Stage 2 — Vision:** *"Describe the world where your brand has fully succeeded. What has changed for your customers?"*
  → Powers: `[VISION_STMT]` customer impact layer

- **Stage 2 — Vision:** *"What would your industry look like if every brand operated the way you do?"*
  → Powers: `[SUPPORT_DESC]` industry change layer

---

### SLIDE 05 — UNSPOKEN TRUTH

#### Template (Fixed)
```
LAYOUT: B — Full Bleed Light (cream)
BACKGROUND: --cream
STRUCTURE:
  — Top row: slide number left / section label right
  — Upper half: large display headline (2 lines)
  — Center: large italic serif quote block
  — Bottom row: 4 equal stat blocks with colored top border
GRID: Single column top, 4-column grid bottom
```

#### Content Slots (Dynamic — AI Fills)
```
[SECTION_LABEL]   → "The Problem We Solve" (fixed label)
[HEADLINE]        → "UNSPOKEN TRUTH" (fixed label)
[TRUTH_QUOTE]     → The uncomfortable market reality.
                    1–2 sentences. What everyone knows, no one says.
                    Formula: "Most [audience] [painful truth].
                    They [current situation]. [Brand] changes that."
[STAT_1_NUM]      → Old way cost/time metric
[STAT_1_LABEL]    → What that metric represents
[STAT_2_NUM]      → The absence (e.g. "0 Strategy in alternatives")
[STAT_2_LABEL]    → What's missing
[STAT_3_NUM]      → Competitor/alternative weakness metric
[STAT_3_LABEL]    → Label
[STAT_4_NUM]      → Brand's solution metric
[STAT_4_LABEL]    → What the brand delivers instead
```

#### Hierarchy
1. "UNSPOKEN TRUTH" — display title, dominant
2. Truth quote — italic serif, large, center
3. 4 stat blocks — bottom row, equal visual weight
4. Section label — small caps
5. Slide number — muted

#### Discovery Questions That Power This Slide
> **Highest-density Stage 1 slide: Q7, Q8, Q9, Q10 + Stage 2**
> Q7 also powers Slides 03, 08, 10 · Q8 also powers Slides 08, 09 · Q9 also powers Slides 09, 11 · Q10 also powers Slides 09, 11

- **Q7 (Stage 1):** *"What is the main problem you solve for them?"*
  → Powers: `[TRUTH_QUOTE]`, `[STAT blocks]`
  → Also used in: **Slide 03** (Mission), **Slide 08** (Problems), **Slide 10** (Messaging)

- **Q8 (Stage 1):** *"How are they solving this problem right now without you?"*
  → Powers: `[STAT_1]`, `[STAT_2]` (old way metrics), `[TRUTH_QUOTE]`
  → Also used in: **Slide 08** (Problems), **Slide 09** (Positioning)

- **Q9 (Stage 1):** *"Name 2–3 competitors or brands you admire."*
  → Powers: `[STAT_3]` competitor framing
  → Also used in: **Slide 09** (Positioning), **Slide 11** (Tone of Voice)

- **Q10 (Stage 1):** *"What do most brands in your space do that you want to avoid?"*
  → Powers: `[TRUTH_QUOTE]` market reality layer
  → Also used in: **Slide 09** (Positioning), **Slide 11** (Tone of Voice)

- **Stage 2 — Market Reality:** *"What's the thing everyone in your industry accepts as normal that you think is completely wrong?"*
  → Powers: `[TRUTH_QUOTE]` sharp edge

- **Stage 2 — Market Reality:** *"What does your ideal customer believe right now that isn't serving them?"*
  → Powers: `[TRUTH_QUOTE]` audience belief layer
  → Also used in: **Slide 08** (Problems)

---

### SLIDE 06 — BRAND VALUES

#### Template (Fixed)
```
LAYOUT: F — Grid (2×2)
BACKGROUND: --ink
STRUCTURE:
  — Top section: section label + display headline, full width, padded
  — Main section: 2×2 grid of value cards
  — Each card: value name top / description body
  — Cards alternate bg: --ink / slightly darker
GRID: 2 columns × 2 rows, no gaps (1px separator lines)
```

#### Content Slots (Dynamic — AI Fills)
```
[HEADLINE]        → "BRAND VALUES" (fixed label)
[SECTION_LABEL]   → "Core Beliefs" (fixed label)

Per card (×4):
[VALUE_NAME_N]    → 2–3 word value name. Specific, not generic.
                    Not "Integrity" — "Strategy First"
[VALUE_DESC_N]    → 2–3 sentences. What this value means in practice.
                    What behavior it produces. What it would never allow.
```

#### Hierarchy
1. "BRAND VALUES" — top section, display
2. Value names — accent color, display font, each card
3. Value descriptions — body, muted
4. Section label — small caps
5. Slide number — top-right, muted

#### Discovery Questions That Power This Slide
> **Multi-source: Q11 + Stage 2 Values + Stage 2 Purpose**
> Q11 also powers Slides 03, 04

- **Q11 (Stage 1):** *"Why did you really start this — beyond making money?"*
  → Powers: `[VALUE_NAME]` and `[VALUE_DESC]` for purpose-driven value
  → Also used in: **Slide 03** (Mission), **Slide 04** (Vision)

- **Stage 2 — Values:** *"What are 3 things you would never compromise on, even if it cost you a client?"*
  → Powers: `[VALUE_NAME_1–3]`, `[VALUE_DESC_1–3]`

- **Stage 2 — Values:** *"What behaviors or attitudes do you absolutely not tolerate?"*
  → Powers: `[VALUE_DESC]` boundary layer

- **Stage 2 — Values:** *"If a client offered double your rate but wanted you to operate wrongly — what would make you say no?"*
  → Powers: `[VALUE_DESC]` non-negotiable layer

- **Stage 2 — Purpose:** *"What would it mean to the people you serve if [Brand Name] didn't exist?"*
  → Powers: `[VALUE_DESC]` impact-driven value
  → Also used in: **Slide 03** (Mission)

---

### SLIDE 07 — AUDIENCE PERSONA

#### Template (Fixed)
```
LAYOUT: B — Full Bleed Light (cream)
BACKGROUND: --cream
STRUCTURE:
  — Top row: section label left / slide number right
  — Below top: display headline
  — Main section: 2-column grid
    LEFT:  pull quote + body description paragraph
    RIGHT: persona name header / 3 stat blocks / category tags
GRID: 2 columns (equal), main content area
```

#### Content Slots (Dynamic — AI Fills)
```
[SECTION_LABEL]   → "Who We Serve" (fixed label)
[HEADLINE]        → "AUDIENCE PERSONA" (fixed label)
[PULL_QUOTE]      → 2–3 sentence human portrait (italic serif).
                    No demographics. All psychology and behavior.
[BODY_DESC]       → Paragraph expanding on the persona.
                    What they've tried, believe, how they decide.
[PERSONA_NAME]    → The persona title — not a demographic.
                    e.g. "THE INTENTIONAL FOUNDER"
[STAT_1_NUM]      → Age range
[STAT_1_LABEL]    → "Age Range"
[STAT_2_NUM]      → Business stage
[STAT_2_LABEL]    → "Stage"
[STAT_3_NUM]      → Budget or willingness-to-pay signal
[STAT_3_LABEL]    → Relevant metric label
[TAG_1–4]         → 3–4 business type or identity tags
```

#### Hierarchy
1. "AUDIENCE PERSONA" — display title, dominant
2. Pull quote — left panel, italic serif, large
3. Persona name — right panel, bold header
4. Stat blocks — right panel, visual anchors
5. Body description — left panel, body
6. Category tags — right panel bottom, small

#### Discovery Questions That Power This Slide
> **Multi-source: Q4, Q5, Q6 + Stage 2 Audience**
> Q6 also powers Slides 08, 10 · Q5 also powers Slide 02

- **Q4 (Stage 1):** *"Who do you serve — local, national, or global? B2B or B2C?"*
  → Powers: `[TAG_1–4]`, `[STAT blocks]`
  → Also used in: **Slide 09** (Positioning)

- **Q5 (Stage 1):** *"Where are you right now — pre-launch, just launched, operating?"*
  → Powers: `[STAT_2]` stage context
  → Also used in: **Slide 02** (Hello)

- **Q6 (Stage 1):** *"Describe your ideal customer as a person — not a demographic."*
  → Powers: `[PULL_QUOTE]`, `[BODY_DESC]`, `[PERSONA_NAME]`
  → Also used in: **Slide 08** (Problems), **Slide 10** (Messaging)

- **Stage 2 — Audience:** *"What's the thing they're secretly afraid of that they'd never say out loud?"*
  → Powers: `[BODY_DESC]` fear layer
  → Also used in: **Slide 08** (Problems)

- **Stage 2 — Audience:** *"What does your ideal customer say to themselves at 2am when they can't sleep?"*
  → Powers: `[PULL_QUOTE]` emotional texture
  → Also used in: **Slide 08** (Problems)

- **Stage 2 — Audience:** *"What kind of person are they outside of work?"*
  → Powers: `[BODY_DESC]` identity layer

---

### SLIDE 08 — THE PROBLEM

#### Template (Fixed)
```
LAYOUT: A — Full Bleed Dark
BACKGROUND: --ink
STRUCTURE:
  — Top row: section label left / slide number right (compact)
  — Below top: display headline (2 lines)
  — Main section: vertical list of 5 problem items
  — Each item: large faded number left / title + description right
  — Items separated by subtle horizontal lines
GRID: Single column list, full width
```

#### Content Slots (Dynamic — AI Fills)
```
[SECTION_LABEL]   → "Pain Points" (fixed label)
[HEADLINE]        → "THE PROBLEM" (fixed label)

Per problem item (×5):
[PROBLEM_NUM_N]   → 01–05 (auto-generated)
[PROBLEM_TITLE_N] → Bold name. 3–6 words. Specific.
[PROBLEM_DESC_N]  → 1–2 sentences. The real felt experience.
                    What it costs: time, money, confidence, opportunity.
```

#### Hierarchy
1. "THE PROBLEM" — display title, dominant
2. Problem titles — bold, one per item
3. Problem numbers — large, decorative, faded
4. Problem descriptions — body, muted
5. Section label — small caps

#### Discovery Questions That Power This Slide
> **Multi-source: Q6, Q7, Q8 + Stage 2 Audience + Stage 2 Market Reality**
> Q6 also powers Slides 07, 10 · Q7 also powers Slides 03, 05, 10 · Q8 also powers Slides 05, 09

- **Q6 (Stage 1):** *"Describe your ideal customer as a person."*
  → Powers: `[PROBLEM_TITLE/DESC]` — what this type of person experiences
  → Also used in: **Slide 07** (Audience), **Slide 10** (Messaging)

- **Q7 (Stage 1):** *"What is the main problem you solve for them?"*
  → Powers: `[PROBLEM_TITLE_1]`, `[PROBLEM_DESC_1]` primary problem
  → Also used in: **Slide 03** (Mission), **Slide 05** (Unspoken Truth), **Slide 10** (Messaging)

- **Q8 (Stage 1):** *"How are they solving this problem right now without you?"*
  → Powers: `[PROBLEM_TITLE_2–3]` problems with alternatives
  → Also used in: **Slide 05** (Unspoken Truth), **Slide 09** (Positioning)

- **Stage 2 — Audience:** *"What have they already tried before finding you, and why did it fail them?"*
  → Powers: `[PROBLEM_DESC_2–3]` failure context
  → Also used in: **Slide 09** (Positioning)

- **Stage 2 — Audience:** *"What's the emotional cost of this problem — not just the practical one?"*
  → Powers: `[PROBLEM_DESC_4–5]` emotional layer

- **Stage 2 — Market Reality:** *"What does your ideal customer believe right now that isn't serving them?"*
  → Powers: `[PROBLEM_DESC]` belief-level problem
  → Also used in: **Slide 05** (Unspoken Truth)

---

### SLIDE 09 — BRAND POSITIONING

#### Template (Fixed)
```
LAYOUT: B — Full Bleed Light (cream)
BACKGROUND: --cream
STRUCTURE:
  — Top row: section label left / slide number right
  — Below top: display headline (2 lines)
  — Main section: 2-column grid
    LEFT:  positioning pull quote (italic serif) +
           body description + highlighted statement box
    RIGHT: competitor comparison table
GRID: 2 columns (equal), main content area
```

#### Content Slots (Dynamic — AI Fills)
```
[SECTION_LABEL]   → "Where We Stand" (fixed label)
[HEADLINE]        → "BRAND POSITIONING" (fixed label)
[POSITION_QUOTE]  → The competitive claim (italic serif).
                    Formula: "The only [category] that [differentiator]
                    for [audience]."
[SUPPORT_DESC]    → 2–3 sentences. The competitive lane.
[HIGHLIGHT_BOX]   → Single sharpest sentence. What the founder
                    would say on stage.

COMPARISON TABLE:
[COMP_ROW_1]      → Brand name (always first, highlighted)
[COMP_ROW_2–4]    → 2–3 competitor names (from Q9)
[COMP_COL_1–4]    → 4 dimensions most relevant to this market
                    (AI selects: Strategy, Speed, Price,
                    Human Access, Ongoing Support, Expertise...)
[CHECKMARKS]      → AI fills ✓ or ✗ per cell based on truth
```

#### Hierarchy
1. "BRAND POSITIONING" — display title, dominant
2. Competitor table — right panel, visual anchor
3. Positioning pull quote — left panel, italic serif, large
4. Highlighted statement box — left panel, accent bg
5. Supporting body text — left panel
6. Section label

#### Discovery Questions That Power This Slide
> **Highest-density overall: Q3, Q4, Q8, Q9, Q10, Q12, Q13 + Stage 2**

- **Q3 (Stage 1):** *"What industry or niche are you in?"*
  → Powers: `[COMP_COL]` relevant dimensions for that market
  → Also used in: **Slide 07** (Audience), **Slide 05** (Unspoken Truth)

- **Q4 (Stage 1):** *"Who do you serve — B2B or B2C?"*
  → Powers: `[POSITION_QUOTE]` audience specificity
  → Also used in: **Slide 07** (Audience)

- **Q8 (Stage 1):** *"How are they solving this problem without you?"*
  → Powers: `[COMP_ROW_2–4]`, `[CHECKMARKS]`
  → Also used in: **Slide 05** (Unspoken Truth), **Slide 08** (Problems)

- **Q9 (Stage 1):** *"Name 2–3 competitors or admired brands."*
  → Powers: `[COMP_ROW_2–4]` competitor names
  → Also used in: **Slide 05** (Unspoken Truth), **Slide 11** (Tone of Voice)

- **Q10 (Stage 1):** *"What do most brands in your space do that you want to avoid?"*
  → Powers: `[SUPPORT_DESC]` competitive differentiation
  → Also used in: **Slide 05** (Unspoken Truth), **Slide 11** (Tone of Voice)

- **Q12 (Stage 1):** *"Where do you want this brand to be in 3 years?"*
  → Powers: `[POSITION_QUOTE]` ambition layer
  → Also used in: **Slide 04** (Vision)

- **Q13 (Stage 1):** *"If your brand could only be known for one thing?"*
  → Powers: `[HIGHLIGHT_BOX]`, `[POSITION_QUOTE]` core claim
  → Also used in: **Slide 04** (Vision), **Slide 10** (Messaging)

- **Stage 2 — Positioning:** *"Finish this: 'We're the only [what you do] that [what makes you different].'"*
  → Powers: `[POSITION_QUOTE]`, `[HIGHLIGHT_BOX]`

- **Stage 2 — Positioning:** *"What do you do that competitors can't or won't?"*
  → Powers: `[SUPPORT_DESC]`, `[CHECKMARKS]`

---

### SLIDE 10 — BRAND MESSAGING

#### Template (Fixed)
```
LAYOUT: A — Full Bleed Dark
BACKGROUND: --ink
STRUCTURE:
  — Top row: section label left / slide number right
  — Below top: display headline (2 lines)
  — Main section: 2-column grid
    LEFT:  core message (large italic serif) +
           anti-message (muted, visually separated)
    RIGHT: 3-row message temperature table
           (Cold / Warm / Hot)
GRID: 2 columns (equal), main content area
```

#### Content Slots (Dynamic — AI Fills)
```
[SECTION_LABEL]   → "How We Speak" (fixed label)
[HEADLINE]        → "BRAND MESSAGING" (fixed label)
[CORE_MESSAGE]    → The primary brand claim. 1–2 sentences.
                    Must work as a headline. Ownable.
[ANTI_MESSAGE]    → What the brand would NEVER say.
                    Uses competitor/generic language as contrast.

TEMPERATURE TABLE:
[COLD_LABEL]      → "Cold Leads" (fixed)
[COLD_MSG]        → For audience who don't know the brand yet.
                    Names the pain. Introduces the category.
[WARM_LABEL]      → "Warm Leads" (fixed)
[WARM_MSG]        → For audience who are considering.
                    Acknowledges their journey. Presents the angle.
[HOT_LABEL]       → "Hot Leads" (fixed, accent color)
[HOT_MSG]         → For audience ready to buy.
                    Specific. Confident. Clear offer.
```

#### Hierarchy
1. "BRAND MESSAGING" — display title, dominant
2. Core message — left panel, large italic serif
3. Temperature table — right panel, 3 rows
4. Anti-message — left panel, muted/faded
5. Section label

#### Discovery Questions That Power This Slide
> **Multi-source: Q2, Q6, Q7, Q13 + Stage 2 Messaging**
> These span 4+ other slides — richest cross-pollination point

- **Q2 (Stage 1):** *"Describe what your business does in one sentence."*
  → Powers: `[CORE_MESSAGE]` foundation
  → Also used in: **Slide 02** (Hello), **Slide 03** (Mission)

- **Q6 (Stage 1):** *"Describe your ideal customer as a person."*
  → Powers: `[COLD_MSG]`, `[WARM_MSG]` — spoken to this specific person
  → Also used in: **Slide 07** (Audience), **Slide 08** (Problems)

- **Q7 (Stage 1):** *"What is the main problem you solve?"*
  → Powers: `[COLD_MSG]`, `[ANTI_MESSAGE]` contrast
  → Also used in: **Slide 03** (Mission), **Slide 05** (Unspoken Truth), **Slide 08** (Problems)

- **Q13 (Stage 1):** *"If your brand could only be known for one thing?"*
  → Powers: `[CORE_MESSAGE]`, `[HOT_MSG]`
  → Also used in: **Slide 04** (Vision), **Slide 09** (Positioning)

- **Stage 2 — Messaging:** *"What's the first thing you want someone to think or feel when they encounter your brand?"*
  → Powers: `[CORE_MESSAGE]` emotional anchor

- **Stage 2 — Messaging:** *"How would you describe what you do to a skeptic who's been burned before?"*
  → Powers: `[WARM_MSG]` trust-building layer

- **Stage 2 — Messaging:** *"What's the line you wish you'd seen a competitor say — but they never did?"*
  → Powers: `[CORE_MESSAGE]` ownable angle

---

### SLIDE 11 — TONE OF VOICE

#### Template (Fixed)
```
LAYOUT: D — Two-Column Split (50/50)
LEFT PANEL: --forest background
  — Top: slide number
  — Center: display headline (2 lines)
  — Bottom: 6 personality tag chips
    (filled = primary traits / outlined = secondary)
RIGHT PANEL: --cream background
  — Top: section label
  — Main: 2-column word grid (USE left / AVOID right)
  — Bottom: on-brand example box with left accent border
GRID: Equal columns, full height
```

#### Content Slots (Dynamic — AI Fills)
```
[HEADLINE]        → "TONE OF VOICE" (fixed label)
[SECTION_LABEL]   → "How We Sound" (fixed label)

[TAG_1–3]         → 3 PRIMARY personality traits (filled chips)
[TAG_4–6]         → 3 SECONDARY personality traits (outlined chips)

[USE_WORD_1–8]    → 8 words the brand owns and uses
[AVOID_WORD_1–8]  → 8 words never used (crossed out style)

[ON_BRAND_EX]     → One real sentence in the brand voice.
                    Not a description — actual copy.
```

#### Hierarchy
1. "TONE OF VOICE" — left panel, display, dominant
2. Personality tags — left panel, visual array
3. Words we use / avoid — right panel, two columns
4. On-brand example — right panel, boxed with border
5. Section label

#### Discovery Questions That Power This Slide
> **Multi-source: Q9, Q10 + Stage 2 Voice**
> Q9, Q10 also power Slides 05, 09

- **Q9 (Stage 1):** *"Name competitors or brands you admire."*
  → Powers: `[USE_WORD]` — what admired brands do right
  → Also used in: **Slide 05** (Unspoken Truth), **Slide 09** (Positioning)

- **Q10 (Stage 1):** *"What do most brands in your space do that you want to avoid?"*
  → Powers: `[AVOID_WORD_1–8]`, `[TAG_4–6]` anti-traits
  → Also used in: **Slide 05** (Unspoken Truth), **Slide 09** (Positioning)

- **Stage 2 — Voice:** *"What brands or people communicate the way you want to?"*
  → Powers: `[TAG_1–3]`, `[USE_WORD_1–8]`

- **Stage 2 — Voice:** *"Pick 3 adjectives you'd want customers to use. Now 3 you'd hate."*
  → Powers: `[TAG_1–3]` (want) + `[AVOID_WORD]` (hate)
  → Also used in: **Slide 12** (Archetype)

- **Stage 2 — Voice:** *"If your brand was a person at a dinner party — how would they behave?"*
  → Powers: `[TAG_1–6]` behavioral translation, `[ON_BRAND_EX]`
  → Also used in: **Slide 12** (Archetype)

- **Stage 2 — Voice:** *"What tone do competitors use that makes you cringe?"*
  → Powers: `[AVOID_WORD_4–8]` sharpens contrast

---

### SLIDE 12 — BRAND ARCHETYPE

#### Template (Fixed)
```
LAYOUT: A — Full Bleed Dark
BACKGROUND: --ink
STRUCTURE:
  — Top row: section label left / slide number right
  — Below top: display headline (2 lines)
  — Main section: 2-column archetype cards (equal width)
    — Primary card: accent color border
    — Secondary card: subtle border
    — Each card: badge / archetype name / description / traits
  — Bottom: full-width combined truth (bordered box)
GRID: 2 columns main, 1 column bottom box
```

#### Content Slots (Dynamic — AI Fills)
```
[HEADLINE]        → "BRAND ARCHETYPE" (fixed label)
[SECTION_LABEL]   → "Brand Character" (fixed label)

PRIMARY CARD:
[ARCH_BADGE_1]    → "Primary Archetype" (fixed)
[ARCH_NAME_1]     → Archetype name. e.g. "THE SAGE"
                    AI selects from 12 Jungian archetypes
[ARCH_DESC_1]     → 2–3 sentences. How this archetype shows up
                    in THIS brand specifically.
[ARCH_TRAITS_1]   → 4 trait words

SECONDARY CARD:
[ARCH_BADGE_2]    → "Secondary Archetype" (fixed)
[ARCH_NAME_2]     → Second archetype name
[ARCH_DESC_2]     → 2–3 sentences
[ARCH_TRAITS_2]   → 4 trait words

[COMBINED_TRUTH]  → 1 sentence synthesizing both archetypes.
                    "[Brand] is the [arch1 behavior] who [arch2 behavior]."
```

#### Hierarchy
1. "BRAND ARCHETYPE" — display title, dominant
2. Primary archetype name — large display, accent border card
3. Secondary archetype name — large display, subtle card
4. Archetype descriptions — body
5. Combined truth — bottom full width
6. Trait tags — smallest, accent color

#### Discovery Questions That Power This Slide
> **Inference slide — AI synthesizes from Stage 2 Personality + Voice**
> No Stage 1 questions directly power this slide

- **Stage 2 — Personality:** *"If your brand was a person at a networking event — how would they behave?"*
  → Powers: `[ARCH_NAME]` selection, `[ARCH_DESC]`
  → Also used in: **Slide 11** (Tone of Voice)

- **Stage 2 — Personality:** *"Pick 3 adjectives you'd want customers to use."*
  → Powers: `[ARCH_TRAITS]`, supports archetype selection
  → Also used in: **Slide 11** (Tone of Voice)

- **Stage 2 — Personality:** *"Who is a public figure or brand that embodies what you want to feel like?"*
  → Powers: `[ARCH_NAME]` selection, `[ARCH_DESC]` framing

- **Stage 2 — Personality:** *"Is your brand more of a guide who shows the way — or a maker who builds?"*
  → Powers: primary vs secondary archetype split, `[COMBINED_TRUTH]`

> **AI Note:** Archetype is not asked directly — it emerges from the pattern of Stage 2 answers. The AI selects from the 12 Jungian archetypes (Innocent, Sage, Explorer, Outlaw, Magician, Hero, Lover, Jester, Everyman, Caregiver, Ruler, Creator) and must justify the selection with specific founder answers.

---

### SLIDE 13 — DESIGN DIRECTION

#### Template (Fixed)
```
LAYOUT: Custom — Stacked sections
STRUCTURE:
  — Top section (padded): display headline + section label
    Background: --sage
  — Middle section: 4-column full-bleed color palette
    Each column = color fill + swatch box + name + hex
  — Bottom section: 2-column typography samples
    Left: display font name + large sample text
    Right: body font name + mixed sample text
    Background: dark
GRID: 4 columns (palette) + 2 columns (typography)
```

#### Content Slots (Dynamic — AI Fills)
```
[HEADLINE]        → "DESIGN DIRECTION" (fixed label)
[SECTION_LABEL]   → "Visual Identity" (fixed label)

COLOR PALETTE (×4):
[COLOR_NAME_N]    → Color name (e.g. "Midnight", "Sage", "Cream")
[COLOR_HEX_N]     → Suggested hex code
[COLOR_FILL_N]    → The actual color (applied by developer)

TYPOGRAPHY:
[DISPLAY_FONT]    → Display font name + sample in that font
[BODY_FONT]       → Body font name + paragraph sample

[DIRECTION_NOTE]  → 1 sentence on emotional feeling the visual
                    identity should convey
```

#### Hierarchy
1. "DESIGN DIRECTION" — display title
2. Color swatches — 4 columns, visual dominance
3. Color names + hex codes
4. Typography samples — below palette, equal columns
5. Section label

#### Discovery Questions That Power This Slide
> **Visual inference only — all Stage 2 Visual Direction**
> These questions are exclusive to this slide

- **Stage 2 — Visual:** *"What feeling should someone have 10 seconds after seeing your brand?"*
  → Powers: `[DIRECTION_NOTE]`, informs palette mood

- **Stage 2 — Visual:** *"Brands or visual styles you love — what specifically?"*
  → Powers: palette direction, typography mood

- **Stage 2 — Visual:** *"Visual styles you want nothing to do with?"*
  → Powers: what to exclude

- **Stage 2 — Visual:** *"If your brand was a physical space — what would it look like?"*
  → Powers: spatial/material metaphor for color and texture

- **Stage 2 — Visual:** *"Does your brand feel more light or dark? Loud or quiet? Bold or refined?"*
  → Powers: palette lightness/weight, typography choice

> **AI Note:** The AI suggests color direction and font pairing based on answers — not arbitrary hex codes. The direction note explains the emotional rationale. Strategist refines in the visual identity phase.

---

### SLIDE 14 — CLOSING

#### Template (Fixed)
```
LAYOUT: C — Full Bleed Accent
BACKGROUND: brand accent color (--lime)
STRUCTURE:
  — Top row: brand name left (small) / version label right
  — Upper: intro micro-line in small caps
  — Center: large display statement (3 lines)
  — Below: italic serif closing quote
  — Bottom: border line separator
  — Bottom row: CTA left / decorative number right (faded)
GRID: Single column, vertically distributed
```

#### Content Slots (Dynamic — AI Fills)
```
[BRAND_NAME]      → Business name (from Q1)
[VERSION]         → "Brand Strategy v1.0" (auto-generated)
[INTRO_LINE]      → "Before any design happens," (fixed)
[DISPLAY_STMT]    → "STRATEGY COMES FIRST." (fixed)
[CLOSING_QUOTE]   → Fixed Stage statement (never changes)
[CTA_LINE]        → "Ready to build your brand?" (fixed)
[CTA_URL]         → Brand website or next step (personalized)
```

#### Hierarchy
1. "STRATEGY COMES FIRST." — dominant, center
2. Closing quote — italic serif, large
3. CTA — bottom, bold
4. Brand name — top, small
5. Decorative number — background, very faded

#### Discovery Questions That Power This Slide
> **Mostly fixed — only Q1 contributes**

- **Q1 (Stage 1):** *"What's the name of your business?"*
  → Powers: `[BRAND_NAME]`

---

## FULL CROSS-REFERENCE TABLES

### Table 1 — Every Question and Every Slide It Powers

| Question | Stage | Slides Powered |
|---|---|---|
| Q1 — Business name | Stage 1 | 01, 02, 14 |
| Q2 — One-sentence description | Stage 1 | 02, 03, 10 |
| Q3 — Industry & niche | Stage 1 | 05, 07, 09 |
| Q4 — Market & customer type | Stage 1 | 07, 09 |
| Q5 — Stage of business | Stage 1 | 02, 07 |
| Q6 — Ideal customer as a person | Stage 1 | 07, 08, 10 |
| Q7 — Main problem solved | Stage 1 | 03, 05, 08, 10 |
| Q8 — Current alternatives | Stage 1 | 05, 08, 09 |
| Q9 — Competitors & admired brands | Stage 1 | 05, 09, 11 |
| Q10 — What to avoid | Stage 1 | 05, 09, 11 |
| Q11 — The deeper why | Stage 1 | 03, 04, 06 |
| Q12 — 3-year vision | Stage 1 | 04, 09 |
| Q13 — The one thing | Stage 1 | 04, 09, 10 |
| Purpose depth | Stage 2 | 03, 06 |
| Audience depth | Stage 2 | 07, 08, 10 |
| Personality | Stage 2 | 11, 12 |
| Values | Stage 2 | 06 |
| Voice | Stage 2 | 11, 12 |
| Visual direction | Stage 2 | 13 |
| Positioning | Stage 2 | 09, 05 |
| Messaging | Stage 2 | 10 |
| Market reality | Stage 2 | 05, 08 |
| Origin/Story | Stage 2 | 02, 03 |

### Table 2 — Every Slide and Its Answer Sources

| Slide | Primary Sources | Cross-Used From |
|---|---|---|
| 01 Cover | Q1 | — |
| 02 Hello | Q1, Q2, Q5 | Stage 2 Origin |
| 03 Mission | Q2, Q7, Q11 | Stage 2 Purpose, Mission |
| 04 Vision | Q11, Q12, Q13 | Stage 2 Vision |
| 05 Unspoken Truth | Q7, Q8, Q9, Q10 | Stage 2 Market Reality, Positioning |
| 06 Values | Q11 | Stage 2 Values, Purpose |
| 07 Audience | Q4, Q5, Q6 | Stage 2 Audience |
| 08 Problems | Q6, Q7, Q8 | Stage 2 Audience, Market Reality |
| 09 Positioning | Q3, Q8, Q9, Q10, Q12, Q13 | Stage 2 Positioning, Q4 |
| 10 Messaging | Q2, Q6, Q7, Q13 | Stage 2 Messaging |
| 11 Tone of Voice | Q9, Q10 | Stage 2 Voice |
| 12 Archetype | — (inferred) | Stage 2 Personality, Voice |
| 13 Design Direction | — (inferred) | Stage 2 Visual Direction |
| 14 Closing | Q1 | — |

### Table 3 — The 6 Reusable Layout Templates

| Template | Used In Slides | Description |
|---|---|---|
| A — Full Bleed Dark | 02 (left), 08, 10, 12 | Dark bg, single column |
| B — Full Bleed Light | 05, 07, 09 | Cream bg, single column |
| C — Full Bleed Accent | 03, 14 | Accent color bg, single column |
| D — Two-Column Split | 02, 04, 11 | Left dark / Right light |
| E — Two-Column Split (alt) | Reserved | Left accent / Right light |
| F — Grid | 06, 13 | 2×2 or multi-column cells |

---

*Stage — Slide Content Map · v1.1 · Template/Content Separation · Confidential*