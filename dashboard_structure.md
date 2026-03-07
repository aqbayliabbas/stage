# Stage — Dashboard Structure Map
## Complete UI Architecture · Views · Components · States · Logic
### Version 1.0 — MVP

---

## HOW TO READ THIS DOCUMENT

The dashboard is broken into four layers:

- **Views** — the distinct pages a user navigates to
- **Components** — the UI blocks that make up each view
- **States** — the different conditions each view can be in (empty, loading, complete, locked...)
- **Logic** — what triggers what, what's visible when, what the AI does

There are two dashboards: the **Founder Dashboard** (what subscribers see) and the **Admin Dashboard** (what the strategist sees). Both are documented here.

---

## GLOBAL ARCHITECTURE

```
stage-app/
│
├── /auth
│   ├── /signup
│   ├── /login
│   └── /forgot-password
│
├── /onboarding                    ← post-signup, pre-dashboard
│   ├── /welcome
│   ├── /discovery/stage-1         ← 13 fixed questions
│   ├── /discovery/processing      ← RAG analysis (loading)
│   ├── /discovery/stage-2         ← dynamic AI questions
│   └── /discovery/generating      ← strategy doc generation
│
├── /dashboard                     ← FOUNDER DASHBOARD
│   ├── /                          ← Home / Overview
│   ├── /strategy                  ← Brand Strategy Document
│   │   └── /[section]             ← Individual section view
│   ├── /assistant                 ← AI Strategic Assistant
│   ├── /pulse                     ← Monthly Brand Pulse
│   │   └── /[month-year]          ← Individual pulse report
│   ├── /calls                     ← Call Booking
│   └── /settings                  ← Account & Billing
│
└── /admin                         ← ADMIN DASHBOARD (strategist only)
    ├── /                          ← Admin Overview
    ├── /subscribers               ← All subscribers list
    │   └── /[user-id]             ← Individual subscriber view
    ├── /calls                     ← All upcoming calls
    ├── /requests                  ← Visual identity requests
    └── /settings                  ← Admin settings
```

---

## NAVIGATION

### Founder Sidebar (Persistent — All Dashboard Views)

```
HEADER
  └── Stage logo (links to /dashboard)

PRIMARY NAV
  ├── 🏠  Overview            → /dashboard
  ├── 📄  Brand Strategy      → /dashboard/strategy
  ├── 💬  AI Assistant        → /dashboard/assistant
  ├── 📊  Brand Pulse         → /dashboard/pulse
  ├── 📞  Strategy Calls      → /dashboard/calls
  └── ⚙️  Settings            → /dashboard/settings

BOTTOM
  ├── Brand name + plan badge
  ├── Next call date (if booked)
  └── User avatar + logout
```

**States:**
- `strategy_incomplete` → Strategy and Pulse nav items show lock icon + tooltip: *"Complete your discovery to unlock"*
- `strategy_complete` → All items unlocked
- `call_booked` → Calls item shows green dot indicator

---

## FOUNDER DASHBOARD

---

### VIEW 1 — OVERVIEW `/dashboard`

**Purpose:** The home base. Shows where the founder is in their journey and surfaces what needs attention.

---

#### COMPONENT 1.1 — Welcome Bar
```
LAYOUT: Full width, top of page
CONTENT:
  — "Good morning/afternoon, [First Name]" greeting
  — Current date
  — Brand name badge
STATE_VARIANTS:
  — discovery_incomplete: "Let's finish building your brand strategy →"
  — strategy_complete:    "Your brand is live. Here's what's happening."
```

---

#### COMPONENT 1.2 — Journey Progress Tracker
```
LAYOUT: Horizontal stepper, full width
STEPS:
  1. Account Created      ● Always complete
  2. Discovery Stage 1    ● Complete / In Progress / Not Started
  3. Discovery Stage 2    ● Complete / In Progress / Locked
  4. Strategy Generated   ● Complete / Generating / Locked
  5. First Call Booked    ● Complete / Not Booked
  6. Visual Identity      ● Requested / Not Requested

STATES:
  — complete:     filled circle, accent color, checkmark
  — in_progress:  pulsing circle, accent color
  — locked:       outline circle, muted
  — not_started:  outline circle, muted

LOGIC:
  — Clicking an incomplete step navigates to that action
  — Clicking a complete step navigates to that section
```

---

#### COMPONENT 1.3 — Strategy Document Card
```
LAYOUT: Large card, left side (60% width)
CONTENT:
  — Section label: "Your Brand Strategy"
  — Brand name as card title
  — Completion status badge: "Complete" / "In Progress" / "Not Started"
  — Preview of 3 strategy sections (Purpose, Mission, Positioning)
    — Each shown as: section name + first sentence truncated
  — "View Full Strategy →" CTA button
  — "Download PDF" secondary button

STATE_VARIANTS:
  — not_started:
      Card shows locked state
      CTA: "Start Your Discovery →" → navigates to /onboarding/discovery/stage-1
  — in_progress:
      Shows progress bar: "X of 13 questions answered"
      CTA: "Continue Discovery →"
  — generating:
      Animated loading state: "Building your strategy..."
      Shows estimated time: "Usually ready in 30 seconds"
  — complete:
      Full preview visible
      CTA: "View Full Strategy →"
      Last updated date shown
```

---

#### COMPONENT 1.4 — Quick Stats Row
```
LAYOUT: 3-column stat row, right side (40% width) or below main card
STATS:
  [STAT 1] Strategy Score
    — Value: % completion of all 9 framework sections
    — Label: "Strategy Complete"
    — Color: green if 100%, amber if <100%

  [STAT 2] Brand Consistency
    — Value: Latest pulse score (0–100)
    — Label: "Brand Consistency"
    — State: "--" if no pulse generated yet

  [STAT 3] Next Call
    — Value: Date of next booked call, or "Not booked"
    — Label: "Next Strategy Call"
    — CTA: "Book Now" if not booked
```

---

#### COMPONENT 1.5 — Activity Feed
```
LAYOUT: Right column or bottom section, scrollable list
TITLE: "Recent Activity"
ITEMS (chronological, newest first):
  — Strategy section updated: "[Section] regenerated"
  — AI chat message sent: "You asked about [topic]"
  — Pulse report ready: "Your [Month] Brand Pulse is ready"
  — Call booked: "Call booked for [date]"
  — PDF downloaded: "Strategy PDF downloaded"
  — Visual identity requested: "Visual identity request sent"

EMPTY STATE:
  — "Your activity will appear here once you start your discovery."

MAX ITEMS SHOWN: 8 (with "View all" link)
```

---

#### COMPONENT 1.6 — Visual Identity Request Banner
```
LAYOUT: Full-width banner, below main content
CONDITION: Only visible when strategy is complete AND no request submitted
CONTENT:
  — Left: "Ready for your visual identity?"
  — Body: "Your strategy is the foundation. Now let's build the visuals."
  — Right: "Request Visual Identity →" CTA button → opens request modal
STYLE: Accent background, high contrast
```

---

### VIEW 2 — BRAND STRATEGY `/dashboard/strategy`

**Purpose:** The founder's complete Brand Strategy Document. The core product value.

---

#### COMPONENT 2.1 — Strategy Header
```
LAYOUT: Full width, sticky top
CONTENT:
  — Brand name (large)
  — "Brand Strategy Document" label
  — Version + last generated date: "v1.0 · Generated [date]"
  — Action buttons row:
      [Download PDF]  [Regenerate Section ▾]  [Share]
STATE:
  — generating: shows spinner + "Generating your strategy..."
  — complete: full header visible
```

---

#### COMPONENT 2.2 — Section Navigation
```
LAYOUT: Left sidebar (sticky) OR top tab bar (mobile)
SECTIONS (links to each section):
  01  Purpose
  02  Vision
  03  Mission
  04  Values
  05  Audience Profile
  06  Their Problems
  07  Positioning Statement
  08  Brand Personality
  09  Tone of Voice

INDICATOR: Active section highlighted, scroll-spy active
COMPLETION: Each section shows ✓ when generated
```

---

#### COMPONENT 2.3 — Strategy Section Blocks
```
LAYOUT: Full-width content area, scrollable
STRUCTURE PER SECTION:
  — Section number + name (heading)
  — Divider line
  — Section content (AI-generated, formatted)
  — Bottom row:
      [Edit Answers] ← opens answer edit modal
      [Regenerate]   ← regenerates this section only
      [Copy]         ← copies section text

SECTION-SPECIFIC FORMATS:

  PURPOSE / VISION / MISSION / POSITIONING:
    → Single text block, 2–4 sentences
    → Displayed in large serif font

  VALUES (×4):
    → 2-column card grid
    → Each card: value name (bold) + description

  AUDIENCE PROFILE:
    → Persona name (large display)
    → Portrait paragraph
    → 3 stat chips (age / stage / budget)
    → Trait tags row

  THEIR PROBLEMS (×5):
    → Numbered list
    → Each: bold title + description

  BRAND PERSONALITY:
    → Trait chips (primary filled / secondary outlined)
    → One-line description per trait

  TONE OF VOICE:
    → Two-column: USE words / AVOID words
    → On-brand example box
    → Off-brand example (muted)

EMPTY STATE (section not yet generated):
  → Locked card with: "Complete your discovery to generate this section"
```

---

#### COMPONENT 2.4 — Edit Answers Modal
```
TRIGGER: "Edit Answers" button on any section
LAYOUT: Slide-in panel from right
CONTENT:
  — Shows the discovery questions that power this section
  — Each question shown with the founder's original answer
  — Founder can edit any answer inline
  — "Regenerate [Section Name]" primary CTA
  — "Cancel" secondary
LOGIC:
  — On submit: AI regenerates only this section with updated answers
  — Other sections unchanged
  — Shows loading state while regenerating
  — On complete: panel closes, section updates in place
```

---

#### COMPONENT 2.5 — PDF Export Bar
```
LAYOUT: Fixed bottom bar (appears on scroll on this view)
CONTENT:
  — "Your Brand Strategy is ready to download"
  — [Download PDF] button
  — Last downloaded: [date] (if previously downloaded)
LOGIC:
  — PDF generated on-demand via backend
  — Spinner during generation
  — Auto-downloads when ready
  — Logs download event in activity feed
```

---

### VIEW 3 — AI ASSISTANT `/dashboard/assistant`

**Purpose:** Persistent AI chat grounded in the founder's specific brand strategy.

---

#### COMPONENT 3.1 — Chat Header
```
LAYOUT: Top bar, fixed
CONTENT:
  — "AI Strategic Assistant" title
  — Brand name badge
  — Note: "Your assistant knows your brand strategy deeply"
  — [Clear Conversation] button (right, muted)
```

---

#### COMPONENT 3.2 — Conversation Area
```
LAYOUT: Scrollable message list, center column (max-width 720px)
MESSAGE TYPES:
  USER MESSAGE:
    — Right-aligned bubble
    — Founder's avatar
    — Timestamp

  AI MESSAGE:
    — Left-aligned, no bubble
    — Stage logo mark
    — Formatted text (markdown rendered)
    — Timestamp
    — [Copy] icon on hover

  SYSTEM MESSAGE:
    — Centered, muted small text
    — e.g. "Conversation started", "Strategy updated — context refreshed"

EMPTY STATE (first visit):
  — Welcome message from AI:
    "I know your brand deeply. Ask me anything —
     from positioning questions to reviewing your copy."
  — 4 suggested prompt chips:
    "Help me write my About page"
    "Review this headline for brand consistency"
    "Suggest a campaign idea for [audience]"
    "What's my brand's core differentiator?"
```

---

#### COMPONENT 3.3 — Message Input
```
LAYOUT: Fixed bottom bar
CONTENT:
  — Textarea (expandable, 1–5 lines)
  — Placeholder: "Ask anything about your brand..."
  — [Send] button (accent color, disabled when empty)
  — Character count (shows when >200 chars)
  — "Shift+Enter for new line" hint (small, muted)

QUICK ACTION CHIPS (above input, scrollable):
  — "Review my copy"
  — "Campaign idea"
  — "Check brand consistency"
  — "Positioning advice"
  — "Who am I speaking to?"
  — "Write in my brand voice"

STATES:
  — idle: normal
  — sending: spinner in send button
  — streaming: AI response appears word by word
  — error: "Something went wrong. Try again." with retry button
```

---

#### COMPONENT 3.4 — Context Panel (Collapsible, Right Side)
```
LAYOUT: Right sidebar, toggleable
TITLE: "Brand Context Active"
CONTENT:
  — List of strategy sections being used as context:
    ✓ Purpose  ✓ Positioning  ✓ Audience
    ✓ Tone of Voice  ✓ Values  ✓ Personality
  — "Your assistant uses your full strategy as context
     on every message"
  — [View Strategy] link
COLLAPSED STATE: Shows "Context ✓" chip in header
```

---

#### COMPONENT 3.5 — Usage Indicator
```
LAYOUT: Below input bar, small text
CONTENT:
  — Messages used this month: X / [limit]
  — Progress bar
  — "Resets [date]"
STATE:
  — normal: muted display
  — warning (>80% used): amber color + "Running low"
  — limit_reached: "Monthly limit reached. Resets [date]."
    → Upgrade prompt if on lower tier
```

---

### VIEW 4 — BRAND PULSE `/dashboard/pulse`

**Purpose:** Monthly AI-generated brand intelligence report.

---

#### COMPONENT 4.1 — Pulse Header
```
LAYOUT: Full width
CONTENT:
  — "Monthly Brand Pulse" title
  — Current month + year
  — "Generated [date]" or "Next pulse in X days"
  — [Download Report] button
```

---

#### COMPONENT 4.2 — Pulse Score Card
```
LAYOUT: Large card, top section
CONTENT:
  — Brand Consistency Score: large number (0–100)
  — Score label: "Brand Consistency Score"
  — Score trend: ↑ +5 from last month / ↓ -3 / → No change
  — Score breakdown bar:
      Strategy Clarity  ████████░░  82%
      Voice Consistency ██████░░░░  60%
      Positioning Fit   █████████░  90%

SCORE RANGES:
  80–100: "Strong" (green)
  60–79:  "Developing" (amber)
  0–59:   "Needs Attention" (red)

EMPTY STATE (first month, no pulse yet):
  → "Your first Brand Pulse will be generated on [date]"
  → "Complete your strategy to get your first score"
```

---

#### COMPONENT 4.3 — Strategic Recommendations
```
LAYOUT: 3-card row
TITLE: "This Month's Recommendations"
CARD STRUCTURE:
  — Priority badge: High / Medium / Low
  — Recommendation title (bold)
  — 2–3 sentence description
  — Action suggestion: "Try this →"

EXAMPLES:
  "Sharpen your positioning statement"
  "Update your About page to match your brand voice"
  "Your tone on social feels off — here's why"
```

---

#### COMPONENT 4.4 — Campaign Idea of the Month
```
LAYOUT: Full-width highlighted card (accent left border)
TITLE: "Campaign Idea"
CONTENT:
  — Campaign name / concept title
  — Target audience for this campaign
  — Core message
  — Suggested channels
  — Tone direction: what to sound like for this campaign
  — "Ask your AI assistant about this →" CTA
    → Pre-fills assistant with: "Tell me more about the [campaign name] idea"
```

---

#### COMPONENT 4.5 — Pulse History
```
LAYOUT: Bottom section, list or timeline
TITLE: "Previous Reports"
CONTENT:
  — List of all past pulse reports
  — Each: Month Year / Score badge / [View] link
EMPTY STATE: "Your report history will appear here after your first pulse."
```

---

### VIEW 5 — STRATEGY CALLS `/dashboard/calls`

**Purpose:** Book, manage, and review monthly strategy calls.

---

#### COMPONENT 5.1 — Call Status Banner
```
LAYOUT: Top of page, conditional
VARIANTS:
  — no_call_booked:
      Amber background
      "You haven't booked your call this month"
      "Book your 30-minute strategy session →" CTA
  — call_booked:
      Green background
      "Your call is confirmed — [Day, Date] at [Time]"
      "Add to calendar" + "Reschedule" links
  — call_completed:
      Muted background
      "Your [Month] call is complete"
      "View call notes →"
```

---

#### COMPONENT 5.2 — Booking Widget
```
LAYOUT: Center card, prominent
CONTENT:
  — "Book Your Monthly Strategy Call" heading
  — "30 minutes · Video call · [Strategist name]"
  — Calendly embed (or native booking UI in Phase 2)
  — What to expect list:
      ✓ Walk through your brand strategy
      ✓ Answer your positioning questions
      ✓ Review any copy or content
      ✓ Plan next steps

STATE:
  — available: calendar shown, dates selectable
  — booked: confirmation state, calendar hidden
    Shows: confirmed date/time, meeting link, add to calendar
  — month_used: "You've used your call this month"
    "Next call available from [date]"
```

---

#### COMPONENT 5.3 — Call History
```
LAYOUT: List below booking widget
TITLE: "Past Calls"
ITEM STRUCTURE:
  — Date + time
  — Duration
  — Status badge: Completed / Cancelled / No-show
  — [View Notes] link → opens notes modal

NOTES MODAL:
  — Call date
  — Key discussion points (added by strategist in admin)
  — Action items
  — Next steps
  — [Close] button

EMPTY STATE: "Your call history will appear here after your first session."
```

---

#### COMPONENT 5.4 — Visual Identity CTA Card
```
LAYOUT: Side card or bottom banner
CONTENT:
  — "Ready to bring your brand to life visually?"
  — "After your strategy call, many founders move on to
     the full visual identity package."
  — "$3,000 · Includes logo, color palette, typography,
     brand guidelines"
  — "Request Visual Identity →" button → opens request modal
CONDITION: Visible only when no active visual identity request
```

---

### VIEW 6 — SETTINGS `/dashboard/settings`

---

#### COMPONENT 6.1 — Profile Settings
```
FIELDS:
  — First name / Last name
  — Email (read-only, contact support to change)
  — Business name
  — Profile photo upload
  — [Save Changes] CTA
```

---

#### COMPONENT 6.2 — Subscription & Billing
```
CONTENT:
  — Current plan: "Stage · $99/month"
  — Next billing date
  — Payment method: card last 4 digits
  — [Update Payment Method] link
  — [Cancel Subscription] link (red, confirmation modal)
  — Invoice history: list of past invoices with [Download] links

CANCEL MODAL:
  — "Are you sure you want to cancel?"
  — What they'll lose: strategy doc, AI assistant, calls, pulse
  — "Pause instead?" option (if available)
  — [Keep My Subscription] primary
  — [Cancel Anyway] secondary (red)
```

---

#### COMPONENT 6.3 — Notification Preferences
```
TOGGLES:
  ✓ Monthly brand pulse ready
  ✓ Call reminder (24h before)
  ✓ Call reminder (1h before)
  ✓ New campaign idea available
  ✓ Strategy update confirmation
  ○ Product updates and tips
```

---

#### COMPONENT 6.4 — Discovery Answers
```
CONTENT:
  — "Your Discovery Answers" heading
  — "These answers power your entire brand strategy"
  — List of all 13 Stage 1 questions with answers
  — [Edit] button per question
  — Note: "Editing an answer will prompt you to regenerate
     affected strategy sections"
```

---

## ONBOARDING FLOW (Pre-Dashboard)

### VIEW: WELCOME `/onboarding/welcome`

```
LAYOUT: Centered, minimal
CONTENT:
  — "Welcome to Stage, [First Name]"
  — "Let's build your brand strategy."
  — What to expect:
      Step 1: 13 discovery questions (~10 min)
      Step 2: AI follow-up questions (~5 min)
      Step 3: Your strategy document is generated
  — "You can save your progress and come back at any time"
  — [Let's Start →] primary CTA
```

---

### VIEW: STAGE 1 DISCOVERY `/onboarding/discovery/stage-1`

```
LAYOUT: Focused, single question per screen
HEADER (fixed):
  — Stage logo
  — Progress bar: Question X of 13
  — "Save & Exit" link

QUESTION AREA (centered):
  — Question number (small, muted)
  — Question text (large, clear)
  — Answer textarea (free text, auto-expanding)
  — [Next →] primary CTA (disabled until answer entered)
  — [← Back] secondary (goes to previous question)

FOLLOW-UP STATE:
  — AI follow-up appears below the original question
  — Slightly indented, with "Tell me more:" label
  — Same input pattern

COMPLETION SCREEN:
  — "Stage 1 complete."
  — "Now I'm going to analyze your answers and
     build your personalized questions."
  — [Continue →] → navigates to /onboarding/discovery/processing
```

---

### VIEW: RAG PROCESSING `/onboarding/discovery/processing`

```
LAYOUT: Full screen, centered animation
CONTENT:
  — Stage logo mark (animated)
  — "Analyzing your answers..."
  — Animated progress steps (shown one by one):
      ✓ Reading your business context
      ✓ Identifying your audience
      ✓ Mapping your competitive landscape
      → Building your personalized questions...
  — Estimated time: "Usually takes 10–15 seconds"

LOGIC:
  — API call to RAG analysis endpoint
  — On complete: auto-navigates to /onboarding/discovery/stage-2
  — On error: shows retry button
```

---

### VIEW: STAGE 2 DISCOVERY `/onboarding/discovery/stage-2`

```
LAYOUT: Same as Stage 1 but with different opening message
OPENING MESSAGE (AI voice):
  — "Based on what you've shared, I have [X] more questions.
     These go deeper — they're the questions most founders
     never get asked."
  — [Let's Continue →]

QUESTION STRUCTURE: Same as Stage 1
PROGRESS BAR: "Question X of Y" (Y = AI-generated count, 5–8)

COMPLETION SCREEN:
  — "That's everything."
  — "You've just given your brand a real foundation."
  — "Generating your Brand Strategy now..."
  — Auto-navigates to /onboarding/discovery/generating
```

---

### VIEW: STRATEGY GENERATING `/onboarding/discovery/generating`

```
LAYOUT: Full screen, centered
CONTENT:
  — Animated logo mark
  — "Building your Brand Strategy..."
  — Animated section reveals (shown as they generate):
      ✓ Purpose
      ✓ Vision
      ✓ Mission
      → Values...
      → Audience Profile...
  — "This takes about 30 seconds"

ON COMPLETE:
  — Transition animation
  — "Your Brand Strategy is ready."
  — [View Your Strategy →] → navigates to /dashboard/strategy
```

---

## ADMIN DASHBOARD

---

### VIEW: ADMIN OVERVIEW `/admin`

```
LAYOUT: 4-column stat cards + tables
STATS ROW:
  — Active Subscribers (number)
  — MRR (revenue)
  — Calls This Month (number)
  — Pending Requests (number)

QUICK TABLES:
  — Upcoming calls (next 7 days): name / date / time / [Notes]
  — New subscribers (last 7 days): name / joined / status
  — Pending visual identity requests: name / date / [Review]
```

---

### VIEW: SUBSCRIBERS `/admin/subscribers`

```
LAYOUT: Searchable, filterable table
COLUMNS:
  Name · Email · Joined · Plan · Status · Last Active · Calls · [View]

FILTERS:
  — Status: Active / Cancelled / Past Due
  — Sort: Newest / Oldest / Name

SEARCH: By name or email
```

---

### VIEW: INDIVIDUAL SUBSCRIBER `/admin/subscribers/[user-id]`

```
TABS:
  Overview | Strategy | Conversations | Calls | Requests

OVERVIEW TAB:
  — Name, email, joined date, plan status
  — Next billing date
  — Quick stats: calls used / pulse reports sent / messages sent

STRATEGY TAB:
  — Full read-only view of founder's brand strategy document
  — All 9 sections visible
  — Shows last generated date per section

CONVERSATIONS TAB:
  — Full AI assistant chat history (read-only)
  — Searchable

CALLS TAB:
  — Past calls list
  — Add/edit call notes inline
  — Upcoming call details

REQUESTS TAB:
  — Visual identity request details
  — Status management:
      [Mark as Confirmed] [Mark as In Progress] [Mark as Delivered]
  — Notes field for internal use
```

---

### VIEW: CALLS `/admin/calls`

```
LAYOUT: Calendar view (week) + list view toggle
CALENDAR:
  — All booked calls shown as time blocks
  — Color coded: upcoming (blue) / today (green) / past (gray)

LIST VIEW:
  — Name · Date · Time · Status · [View Notes] [Add Notes]

ADD NOTES PANEL (slide-in):
  — Founder name + call date
  — Key points (free text)
  — Action items (list, add/remove)
  — Next steps
  — [Save Notes] → visible to founder in their /calls view
```

---

### VIEW: VISUAL IDENTITY REQUESTS `/admin/requests`

```
LAYOUT: Kanban board OR table view
COLUMNS (Kanban):
  Pending | Confirmed | In Progress | Delivered

CARD CONTENT:
  — Founder name
  — Request date
  — Strategy doc link
  — Notes

ACTIONS:
  — Move between columns (drag or dropdown)
  — Add internal notes
  — [Email Founder] quick action
```

---

## MODALS & OVERLAYS

### Visual Identity Request Modal
```
TRIGGER: "Request Visual Identity" button (multiple locations)
CONTENT:
  — "Request Your Visual Identity" heading
  — What's included: logo, color palette, typography, brand guidelines
  — Investment: $3,000 (fixed)
  — Estimated timeline: 2–3 weeks
  — Notes field: "Anything specific you want us to know?"
  — [Send Request] primary CTA
  — [Cancel] secondary
ON SUBMIT:
  — Creates request in database
  — Notifies strategist via email
  — Shows success state: "Request sent! Expect a reply within 24 hours."
```

---

### Strategy Regeneration Confirmation Modal
```
TRIGGER: "Regenerate" button on any strategy section
CONTENT:
  — "Regenerate [Section Name]?"
  — "This will replace your current [section] with a new version
     based on your latest answers."
  — "Your other sections won't be affected."
  — [Regenerate] primary (accent)
  — [Cancel] secondary
```

---

### Cancel Subscription Modal
```
TRIGGER: "Cancel Subscription" in settings
CONTENT:
  — "Before you go..."
  — What they'll lose (list)
  — "Would you prefer to pause for a month instead?"
  — [Pause My Subscription] primary
  — [Cancel Anyway] destructive secondary
  — [Keep My Subscription] link
```

---

## STATE MANAGEMENT OVERVIEW

### Founder Journey States

```
STATE: discovery_not_started
  → Redirect to /onboarding/welcome on dashboard visit
  → All dashboard views locked except settings

STATE: discovery_stage1_in_progress
  → Redirect to /onboarding/discovery/stage-1
  → Shows progress of Stage 1

STATE: discovery_stage1_complete
  → Redirect to /onboarding/discovery/processing
  → Automatic RAG trigger

STATE: rag_processing
  → Show /onboarding/discovery/processing loading screen
  → Poll for completion

STATE: discovery_stage2_in_progress
  → Show /onboarding/discovery/stage-2
  → Shows dynamic questions

STATE: strategy_generating
  → Show /onboarding/discovery/generating
  → Poll for completion

STATE: strategy_complete
  → Full dashboard unlocked
  → Redirect to /dashboard/strategy on first completion

STATE: subscription_cancelled
  → Dashboard visible but locked (read-only)
  → Persistent "Reactivate" banner
  → All interactive features disabled
```

---

## NOTIFICATION SYSTEM

### In-App Notifications (Bell icon, top nav)

| Trigger | Message |
|---|---|
| Strategy generated | "Your Brand Strategy is ready to view" |
| Pulse report ready | "Your [Month] Brand Pulse is ready" |
| Call confirmed | "Your call on [date] is confirmed" |
| Call reminder 24h | "Your strategy call is tomorrow at [time]" |
| Call reminder 1h | "Your strategy call starts in 1 hour" |
| Request received (admin) | "New visual identity request from [name]" |
| Notes added | "[Strategist] added notes from your call" |
| Section regenerated | "Your [Section] has been updated" |

### Email Notifications

| Trigger | Subject |
|---|---|
| Signup | "Welcome to Stage — let's build your brand" |
| Strategy ready | "Your Brand Strategy is ready" |
| Pulse ready | "Your [Month] Brand Pulse — [Score]/100" |
| Call booked | "Your strategy call is confirmed" |
| Call reminder | "Your call is tomorrow / in 1 hour" |
| Request submitted | "We received your visual identity request" |
| Payment failed | "Action needed — update your payment method" |
| Cancellation | "Your Stage subscription has been cancelled" |

---

## RESPONSIVE BEHAVIOR

```
DESKTOP (>1280px):
  — Full sidebar navigation
  — Two-column layouts where documented
  — Full strategy document sidebar visible

TABLET (768–1280px):
  — Sidebar collapses to icons only (hover to expand)
  — Two-column layouts stack to single column
  — Strategy navigation moves to top tabs

MOBILE (<768px):
  — Bottom tab bar replaces sidebar
  — All layouts single column
  — Chat input fixed to bottom
  — Modals full screen
  — PDF download triggers browser download
```

---

## LOADING STATES (All Views)

```
SKELETON SCREENS: Used on initial page load for all data-heavy views
SPINNERS: Used for inline actions (regenerate, send message, book call)
PROGRESS ANIMATIONS: Used for long operations (RAG analysis, strategy generation)
OPTIMISTIC UI: Message sent immediately in chat, confirmed on server response
ERROR STATES: All API calls have retry UI and user-friendly error messages
```

---
