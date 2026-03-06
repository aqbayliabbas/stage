# Stage — Onboarding & Dashboard
**UI Copy & UX Specification — v1.0**

---

## Design Direction

**Aesthetic:** Dark, refined, confident. Deep navy background with violet accents. Clean sans-serif typography. Generous white space. No clutter, no noise — every element earns its place.

**Feeling:** Walking into a premium studio. Strategic. Calm. Expert.

**Font pairing:** Display — `Fraunces` or `Playfair Display` for headers. Body — `DM Sans` or `Sora` for UI text.

**Color tokens:**
```
--bg-primary:     #0D0D1A   (deep navy — main background)
--bg-card:        #13132A   (slightly lighter — card surfaces)
--bg-input:       #1A1A35   (form fields)
--accent:         #6C63FF   (violet — primary CTA, highlights)
--accent-soft:    #2D2A6E   (muted violet — hover states, borders)
--text-primary:   #F0F0FF   (near white)
--text-secondary: #9090B8   (muted — labels, hints)
--success:        #22C55E   (green — completion states)
--border:         #2A2A4A   (subtle borders)
```

---

## 1. Sign Up Page

### Layout
Full-screen split: left side brand statement (60%), right side form (40%).

### Left Panel — Brand Statement
```
[Stage wordmark — top left]

                    "Your brand starts
                     with strategy.
                     Not a logo."

         Join 200+ founders who launched with clarity.
```

### Right Panel — Form

**Heading:**
```
Create your account
```

**Subheading:**
```
Start your brand strategy in minutes.
```

**Fields:**
```
Full name
[ John Smith                              ]

Email address
[ john@company.com                        ]

Password
[ ••••••••••••••••                        ]

[        Create account →         ]

Already have an account? Sign in
```

**Below button:**
```
🔒  Secure checkout powered by Stripe.
    Cancel anytime.
```

**Social proof (small, bottom):**
```
"Stage gave me more clarity in 30 minutes
 than 3 months of trying to figure it out alone."
— Karim T., SaaS founder
```

---

## 2. Sign In Page

### Layout
Centered card on dark background. Minimal.

```
[Stage wordmark]

Welcome back

[ Email address                           ]
[ Password                         Show ] ]

[          Sign in →               ]

Forgot your password?

─────────────── or ───────────────

[  Continue with Google  ]

Don't have an account? Start free →
```

---

## 3. Onboarding Flow

### 3.1 Welcome Screen
*Shown once — immediately after first signup & payment*

```
┌─────────────────────────────────────────────┐
│                                             │
│   Welcome to Stage, [First Name].           │
│                                             │
│   You're about to build the strategic       │
│   foundation your brand has been missing.   │
│                                             │
│   Here's what happens next:                 │
│                                             │
│   ① Answer 13 discovery questions           │
│      (~8 minutes)                           │
│                                             │
│   ② Our AI asks you the deeper questions    │
│      based on your answers                  │
│      (~5 minutes)                           │
│                                             │
│   ③ Receive your full Brand Strategy        │
│      Document — ready to download           │
│                                             │
│   There are no wrong answers.               │
│   Just be honest.                           │
│                                             │
│   [      Let's build your brand →      ]    │
│                                             │
└─────────────────────────────────────────────┘
```

---

### 3.2 Stage 1 — Structured Discovery Form

**UI Pattern:** One question per screen. Progress bar at top. Back arrow top left. Auto-save on every answer.

**Progress bar copy:**
```
Stage 1 of 2  ·  Question [X] of 13
████████░░░░░░░░░░░░  [X]/13
```

---

**Question 1**
```
Let's start with the basics.

What is your business name?
(Working name is fine if you're pre-launch)

[ Your business name...                   ]

                              Next →
```

---

**Question 2**
```
In one sentence — what does your business do?

Don't overthink it. Just describe it plainly.

[ We help / We make / We sell...           ]

← Back                        Next →
```

---

**Question 3**
```
What industry or niche are you in?

[ e.g. SaaS, e-commerce, coaching,        ]
[      health & wellness, fintech...       ]

← Back                        Next →
```

---

**Question 4**
```
Where are you based, and who do you serve?

○  Local — I serve customers in my city/region
○  National — I serve customers across my country
○  Global — I serve customers anywhere

← Back                        Next →
```

---

**Question 5**
```
Where are you right now?

○  Pre-launch — still building
○  Just launched — less than 3 months in
○  Early stage — 3 to 12 months in
○  Growing — over 12 months in

← Back                        Next →
```

---

**Question 6**
```
Describe your ideal customer as a person —
not a demographic.

Not "25–34 year old males." Tell us who they
really are. What do they care about? How do
they think?

[ They are the kind of person who...       ]




← Back                        Next →
```

---

**Question 7**
```
What is the main problem you solve for them?

Be specific. Vague answers produce vague strategy.

[ The core problem I solve is...           ]




← Back                        Next →
```

---

**Question 8**
```
How are they currently solving that problem
without you?

What do they use instead? What workarounds
do they have?

[ Right now they probably...               ]




← Back                        Next →
```

---

**Question 9**
```
Name 2 or 3 competitors or brands you admire
in your space.

They don't have to be direct competitors —
just brands that are doing something right.

[ Brand 1                                  ]
[ Brand 2                                  ]
[ Brand 3 (optional)                       ]

← Back                        Next →
```

---

**Question 10**
```
What do most brands in your industry
say or look like — that you want to avoid?

What's the cliché in your space?

[ Most brands in my space...               ]




← Back                        Next →
```

---

**Question 11**
```
Why did you really start this?

Beyond revenue — what's the deeper motivation?
What would make this feel worth it?

[ I started this because...                ]




← Back                        Next →
```

---

**Question 12**
```
Where do you want this brand to be in 3 years?

Think big. Don't edit yourself.

[ In 3 years, I want...                    ]




← Back                        Next →
```

---

**Question 13**
```
Last one.

If your brand could only be known for
one thing — what would it be?

[ We want to be the brand that...          ]




← Back              See what's next →
```

---

### 3.3 Stage 1 Completion Screen

```
┌─────────────────────────────────────────────┐
│                                             │
│   ✓  Stage 1 complete.                      │
│                                             │
│   Good answers. Now the real work begins.   │
│                                             │
│   Based on what you've shared, our AI       │
│   has identified the key questions that     │
│   will define your brand strategy.          │
│                                             │
│   Stage 2 is a conversation.                │
│   Answer honestly. It takes about           │
│   5 minutes.                                │
│                                             │
│   [    Continue to Stage 2 →    ]           │
│                                             │
│   ────────────────────────────              │
│   💾  Your answers are saved.               │
│       You can return anytime.               │
│                                             │
└─────────────────────────────────────────────┘
```

---

### 3.4 Stage 2 — AI Conversation Layer

**UI Pattern:** Chat-style interface. AI message on left with Stage avatar. Founder types below. Clean, focused — no distractions.

**Header:**
```
Stage 2 of 2  ·  Powered by your answers
Question [X] of [Y]
```

---

**Opening message from AI:**
```
[Stage]

Based on what you've shared, I want to dig
into a few things that will make the difference
between a good brand and a great one.

These questions have no right answer —
just your honest truth.

Ready?
```

*[Founder types: "Yes" or clicks Ready button]*

---

**AI question format:**
```
[Stage]

[Dynamically generated question based on
RAG analysis of Stage 1 answers]

Example:
"You mentioned you want to be known as the
honest alternative in your space. What does
dishonesty look like in your industry —
and what would you never do, even if it
cost you clients?"

[ Type your answer...                      ]

                         Send  →
```

---

**AI follow-up (if answer is vague):**
```
[Stage]

That's a good start. Can you give me
a specific example of that?

[ Type your answer...                      ]

                         Send  →
```

---

**Stage 2 Completion:**
```
[Stage]

That's everything I need.

You've given me strong material to
work with. Generating your Brand
Strategy Document now.

This takes about 30 seconds.
```

---

### 3.5 Generation Loading Screen

```
┌─────────────────────────────────────────────┐
│                                             │
│                                             │
│         Building your brand strategy...     │
│                                             │
│    ████████████████████░░░░   78%           │
│                                             │
│    ✓  Analyzing your discovery answers      │
│    ✓  Defining your positioning             │
│    ✓  Crafting your audience profile        │
│    ◌  Writing your tone of voice            │
│    ◌  Finalizing your brand document        │
│                                             │
│                                             │
│    "Strategy is deciding what not to do."   │
│                 — Michael Porter            │
│                                             │
└─────────────────────────────────────────────┘
```

---

### 3.6 Strategy Ready Screen

```
┌─────────────────────────────────────────────┐
│                                             │
│         ✦                                   │
│                                             │
│   Your Brand Strategy is ready.             │
│                                             │
│   We've built the strategic foundation      │
│   for [Business Name].                      │
│                                             │
│   Purpose · Vision · Mission · Values       │
│   Audience · Positioning · Voice            │
│                                             │
│   [      View my strategy →      ]          │
│                                             │
│   [  ↓  Download PDF  ]                     │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 4. Dashboard — Landing (Post Sign-in)

### 4.1 Layout Structure

```
┌──────────┬────────────────────────────────────┐
│          │  Top bar                           │
│  Side    ├────────────────────────────────────┤
│  Nav     │                                    │
│          │  Main content area                 │
│  [Logo]  │                                    │
│          │                                    │
│  Nav     │                                    │
│  items   │                                    │
│          │                                    │
│  [User]  │                                    │
└──────────┴────────────────────────────────────┘
```

---

### 4.2 Sidebar Navigation

```
┌─────────────────┐
│  ✦ Stage        │
├─────────────────┤
│                 │
│  ⬡  Dashboard   │
│  ◈  My Brand    │
│  ✦  AI Advisor  │
│  ◷  Book a Call │
│  ↗  Get Visuals │
│                 │
├─────────────────┤
│                 │
│  ⚙  Settings    │
│  ◎  Billing     │
│                 │
├─────────────────┤
│                 │
│  [Avatar]       │
│  [First Name]   │
│  [Plan badge]   │
│                 │
└─────────────────┘
```

---

### 4.3 Top Bar

```
Good morning, [First Name].    ·    [Brand Name]    [↓ Download PDF]    [🔔]
```

---

### 4.4 Dashboard Home — Hero Section

**If strategy is complete:**
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  [Business Name]                        ● Strategy Live │
│                                                         │
│  "[Positioning statement — pulled from their doc]"      │
│                                                         │
│  [  View Full Strategy  ]   [  ↓ Download PDF  ]        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**If strategy is not yet complete (returning before finishing):**
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  Your brand strategy is waiting.                        │
│                                                         │
│  You're [X]% through your discovery.                    │
│  It takes about [Y] more minutes to complete.           │
│                                                         │
│  [   Continue where you left off →   ]                  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

### 4.5 Dashboard — Quick Stats Row

```
┌────────────────┐  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│                │  │                │  │                │  │                │
│  Strategy      │  │  AI Advisor    │  │  Next Call     │  │  Brand Pulse   │
│  Complete      │  │  Chats         │  │                │  │                │
│                │  │                │  │                │  │                │
│  ✓  Done       │  │  12 messages   │  │  Mar 14, 2pm   │  │  In 8 days     │
│                │  │                │  │                │  │                │
└────────────────┘  └────────────────┘  └────────────────┘  └────────────────┘
```

---

### 4.6 Dashboard — Main Content Grid

**Left column (wider):**

```
┌─────────────────────────────────────────┐
│  Your Brand Strategy                    │
│  ─────────────────────────────────────  │
│                                         │
│  Purpose        ████████████  Done  ✓  │
│  Vision         ████████████  Done  ✓  │
│  Mission        ████████████  Done  ✓  │
│  Values         ████████████  Done  ✓  │
│  Audience       ████████████  Done  ✓  │
│  Positioning    ████████████  Done  ✓  │
│  Personality    ████████████  Done  ✓  │
│  Tone of Voice  ████████████  Done  ✓  │
│                                         │
│  [  View Full Strategy  ]               │
│  [  ↓ Download PDF      ]               │
│                                         │
└─────────────────────────────────────────┘
```

```
┌─────────────────────────────────────────┐
│  AI Strategic Advisor    [Open chat →]  │
│  ─────────────────────────────────────  │
│                                         │
│  Ask anything about your brand.         │
│  I know your strategy inside out.       │
│                                         │
│  [ Check my website copy... ] →         │
│  [ Write a campaign for...  ] →         │
│  [ Am I on-brand when...    ] →         │
│                                         │
│  [ Ask your advisor...                ] │
│                                         │
└─────────────────────────────────────────┘
```

**Right column (narrower):**

```
┌───────────────────────────┐
│  Monthly Strategy Call    │
│  ─────────────────────    │
│                           │
│  Your next call:          │
│  March 14 · 2:00 PM       │
│                           │
│  [  Manage booking  ]     │
│                           │
│  ─────────────────────    │
│                           │
│  No call booked yet?      │
│  [  Book your call →  ]   │
│                           │
└───────────────────────────┘
```

```
┌───────────────────────────┐
│  Brand Pulse              │
│  ─────────────────────    │
│                           │
│  Next report:             │
│  March 1st                │
│                           │
│  Last score:              │
│  Brand Clarity  87/100    │
│  ████████████░░           │
│                           │
│  [  View last report  ]   │
│                           │
└───────────────────────────┘
```

```
┌───────────────────────────┐
│  ✦ Ready for visuals?     │
│  ─────────────────────    │
│                           │
│  Your strategy is your    │
│  brief. We handle         │
│  the rest.                │
│                           │
│  Full visual identity     │
│  from $3,000              │
│                           │
│  [  Request visuals →  ]  │
│                           │
└───────────────────────────┘
```

---

### 4.7 My Brand Page

*Full strategy document view*

```
[Back to Dashboard]

[Business Name] — Brand Strategy          [↓ Download PDF]  [✏ Edit]
──────────────────────────────────────────────────────────────────────

  PURPOSE
  ───────
  [Generated purpose text]


  VISION
  ──────
  [Generated vision text]


  MISSION
  ───────
  [Generated mission text]


  VALUES
  ──────
  [Value 1 — name]
  [Value 1 — description]

  [Value 2 — name]
  [Value 2 — description]

  [Value 3 — name]
  [Value 3 — description]


  AUDIENCE PROFILE
  ────────────────
  [Generated audience description]

  Name       [Audience persona name]
  Age        [Age range]
  Traits     [Trait 1]  [Trait 2]  [Trait 3]


  THEIR PROBLEMS
  ──────────────
  [Problem 1]
  [Problem 2]
  [Problem 3]


  POSITIONING STATEMENT
  ─────────────────────
  [Generated positioning statement]


  BRAND PERSONALITY
  ─────────────────
  Primary archetype    [Archetype name]
  Secondary archetype  [Archetype name]

  Traits   [Trait 1]  [Trait 2]  [Trait 3]
           [Trait 4]  [Trait 5]


  TONE OF VOICE
  ─────────────
  How we speak      [Description]
  Words we use      [Word 1]  [Word 2]  [Word 3]
  Words we avoid    [Word 1]  [Word 2]  [Word 3]


──────────────────────────────────────────────────────────────────────
[↓ Download PDF]                          Last updated: [Date]
```

---

### 4.8 Micro-copy & Empty States

**First time on AI Advisor (no chats yet):**
```
Your AI advisor knows your brand completely.

Ask it to review your website copy, write a
campaign brief, check if something is on-brand,
or just think out loud about your positioning.

[ What should I post about this week?  ] →
[ Review my homepage headline          ] →
[ Is this email on-brand?              ] →
```

**No call booked yet:**
```
Your monthly strategy call is included.

30 minutes with a senior brand strategist —
once a month, focused entirely on your brand.

[ Book your first call → ]
```

**Brand Pulse — first month:**
```
Your first Brand Pulse drops on [Date].

Every month, you'll get a brand consistency
score, strategic recommendations, and one
campaign idea — built around your strategy.
```

---

### 4.9 Settings Page

```
Account
───────────────────────────────────────
Full name          [John Smith      ] [Edit]
Email              [john@co.com     ] [Edit]
Password           [Change password ]


Subscription
───────────────────────────────────────
Current plan       Stage — $99/month
Next billing       March 15, 2026
Status             ● Active

[  Manage billing  ]    [  Cancel subscription  ]


Notifications
───────────────────────────────────────
Monthly Brand Pulse email      [● On ]
Call reminder emails           [● On ]
Strategy tips & insights       [○ Off]


Danger Zone
───────────────────────────────────────
[  Delete my account  ]
```

---

### 4.10 Visual Identity Request Page

```
Ready to bring your brand to life visually?

Your strategy is your brief.
We already know exactly who you are and
what your brand stands for.

What's included:
  ✓  Logo system (primary, secondary, icon)
  ✓  Color palette
  ✓  Typography system
  ✓  Brand guidelines document
  ✓  All files, all formats

Investment: $3,000 (one-time)
Timeline: 2–3 weeks

[  Request Visual Identity  ]

─────────────────────────────────────────
Questions? Email us at hello@stage.so
```

---

## 5. Notification & Email Copy

**Welcome email subject:**
```
Welcome to Stage. Let's build your brand.
```

**Strategy ready email subject:**
```
Your Brand Strategy is ready, [First Name].
```

**Monthly brand pulse email subject:**
```
Your March Brand Pulse — [Score]/100
```

**Call reminder email subject:**
```
Your strategy call is tomorrow at [Time].
```

**Payment failed email subject:**
```
Action needed — your Stage subscription
```

**Cancellation email subject:**
```
Before you go, [First Name].
```

---

*Stage — Onboarding & Dashboard Spec — v1.0 — Confidential*
