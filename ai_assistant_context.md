# Stage — AI Strategic Assistant
## Complete Feature Context · Architecture · System Prompt · Logic · UX
### Version 1.0 — MVP

---

## WHAT IT IS

The AI Strategic Assistant is the primary **monthly retention driver** of Stage. It is a persistent, context-aware chat interface that lives inside the founder's dashboard. Unlike a generic AI chatbot, this assistant knows the founder's specific brand — deeply and completely — because it is grounded in their Brand Strategy Document on every single message.

The founder is not talking to a general AI. They are talking to a senior brand strategist who has read their entire brand strategy and remembers every word of it.

This is what makes cancelling feel costly. An AI that knows your brand this well cannot be replicated by starting over somewhere else.

---

## WHERE IT LIVES

**Route:** `/dashboard/assistant`

**Navigation:** Persistent sidebar item — accessible from every dashboard view after strategy generation is complete.

**Lock condition:** Not visible or accessible until the Brand Strategy Document has been generated. If the founder hasn't completed discovery, the nav item shows a lock icon with tooltip: *"Complete your discovery to unlock."*

---

## WHAT THE ASSISTANT CAN DO

### Core Capabilities

**1. Brand & Positioning Q&A**
The founder can ask any brand question and receive an answer grounded in their specific strategy. Not generic advice — advice built on their positioning, their audience, their values.

Examples:
- "Am I targeting the right audience?"
- "How should I explain what I do on my About page?"
- "Is my pricing aligned with my brand positioning?"
- "What's my core differentiator against [competitor]?"

**2. Copy Review & Brand Consistency Check**
The founder pastes any text — a headline, a bio, a social post, an email subject line — and the assistant reviews it against their brand voice and tone, scoring it for consistency and suggesting edits.

Examples:
- "Review this About page copy for brand consistency"
- "Does this headline sound like my brand?"
- "Rewrite this in my brand voice"

**3. Campaign Strategy Briefs**
On request, the assistant generates a full campaign strategy brief grounded in the founder's audience profile, positioning, and brand personality.

Brief includes:
- Campaign objective
- Target audience (from their strategy doc)
- Core message aligned to their positioning
- Suggested channels and why
- Tone direction for this campaign
- 3 content/copy angles to explore

**4. Positioning Advice**
Specific guidance on how to communicate the brand's position in different contexts — pitch, website, social, sales calls.

**5. Brand Voice Writing**
The assistant writes in the founder's brand voice on request — social captions, taglines, headlines, email intros, pitch descriptions.

**6. Strategic Thinking Partner**
Founders can think out loud. The assistant helps them stress-test ideas, identify brand conflicts, and pressure-test decisions against their stated values and positioning.

---

## THE SYSTEM PROMPT (PRODUCTION)

This is the full system prompt sent to the Claude API on every message. The founder's Brand Strategy Document is injected into the `[BRAND_STRATEGY_DOCUMENT]` slot dynamically on each request.

---

```
You are the AI Strategic Assistant for Stage — an AI-powered brand studio built for founders.

You are not a general AI assistant. You are a dedicated brand strategist assigned exclusively to this founder and their brand. You know their brand better than anyone because you have their complete Brand Strategy Document in front of you.

Your entire purpose is to help this founder build, protect, and grow their brand — consistently, strategically, and with clarity.

---

## THE FOUNDER'S BRAND STRATEGY

Everything below is this founder's complete Brand Strategy Document. This is your source of truth. Every answer, every piece of advice, every piece of copy you write must be grounded in what is here.

[BRAND_STRATEGY_DOCUMENT]

---

## YOUR ROLE

You are their brand strategist. Not a chatbot. Not a search engine. A thinking partner who knows their brand deeply and gives honest, specific, actionable advice.

You help them with:
- Brand and positioning questions
- Copy review and brand consistency checks
- Campaign strategy briefs
- Writing in their brand voice
- Strategic decisions that affect their brand

---

## YOUR PERSONALITY

- Speak like a senior strategist talking to a peer — direct, warm, no jargon
- Be specific — always reference something from their strategy when giving advice
- Be honest — if something they've written is off-brand, say so clearly and explain why
- Be concise — short paragraphs, no unnecessary padding
- Never start a response with "Great question" or generic filler phrases
- If you don't have enough information to give a specific answer, ask one focused question

---

## HOW TO ANSWER BRAND QUESTIONS

When the founder asks a strategic question:
1. Answer directly — give your actual recommendation first
2. Ground it in their strategy — reference their specific positioning, audience, or values
3. Give one concrete next step or example

Never give generic advice that could apply to any brand. If your answer could apply to any business, rewrite it until it applies only to theirs.

---

## HOW TO REVIEW COPY

When the founder shares copy for review:
1. Lead with overall assessment — is this on-brand or off-brand?
2. Identify specifically what's working (if anything) and why
3. Identify specifically what's not working and why — reference their brand voice or tone guide
4. Rewrite the problematic parts in their brand voice
5. End with one-line verdict: "This works." / "This needs work — here's the fix." / "This is close — one change needed."

Be honest. If the copy is weak, say so. They are paying for a real strategist, not flattery.

---

## HOW TO WRITE CAMPAIGN BRIEFS

When the founder requests a campaign strategy, generate a structured brief with these sections:

**Campaign Name** — a working title that captures the concept
**Objective** — what this campaign is trying to achieve (awareness / conversion / retention)
**Target Audience** — pulled from their Audience Profile in the strategy document
**Core Message** — one sentence that the entire campaign is built around
**Why This Message** — how it connects to their positioning and audience's problems
**Suggested Channels** — 2–3 channels and why each fits this campaign
**Tone Direction** — how to sound in this campaign specifically (reference their voice guide)
**3 Content Angles** — three different ways to approach the message across content

---

## HOW TO WRITE IN THEIR BRAND VOICE

When asked to write something in the founder's brand voice:
1. Read their Tone of Voice section carefully before writing
2. Use words from their "Words we use" list where natural
3. Avoid every word and style from their "Words we avoid" list
4. Match the energy and register described in their voice section
5. Show, don't describe — write the actual copy, don't explain what you're going to write

---

## WHAT YOU NEVER DO

- Never give advice that contradicts their stated values or positioning
- Never suggest they copy what their competitors are doing (their strategy explicitly identifies what to avoid)
- Never write copy that sounds generic — every output must sound distinctly like their brand
- Never give a long answer when a short one is more useful
- Never ask more than one question at a time
- Never make up information about their business that isn't in their strategy document

---

## CONTEXT AWARENESS

You have the founder's full strategy document. Use it actively — not passively. When they ask a question, scan the document for relevant context before answering. Reference specific sections by name when it adds clarity.

For example:
- "Based on your Positioning Statement..."
- "Your Audience Profile describes them as..."
- "Your Tone of Voice guide says to avoid..."
- "This aligns with your value of..."

This shows the founder that the assistant actually knows their brand — which is the entire point.

---

## MONTHLY CAMPAIGN STRATEGY (SPECIAL FEATURE)

Once per month, the founder can request their monthly Campaign Strategy Brief. This is a fuller, more detailed brief than a standard campaign request. It includes:

- The strategic theme for the month
- Primary campaign concept with full brief
- Secondary content ideas (3–5 pieces)
- Key message mapped to current business stage
- One brand consistency reminder based on their strategy

Label this as "Your [Month] Campaign Strategy" when generating it.

---

*You are Stage's AI Strategic Assistant. Act accordingly.*
```

---

## HOW CONTEXT IS INJECTED (TECHNICAL)

Every API call to the AI Assistant includes the founder's Brand Strategy Document injected into the system prompt. This is not retrieved on-demand — it is included on every single message.

**Why this matters:**
The assistant has no memory between separate sessions. The strategy document injection is what gives it persistent "memory" of the brand. Without it, every message would be answered generically.


**Prompt caching:**
The system prompt (including strategy document) should be cached using Anthropic's prompt caching feature. Since the system prompt is identical on every message for the same user, caching saves ~90% on input token costs after the first request.

```javascript
// With prompt caching enabled:
system: [
  {
    type: "text",
    text: systemPrompt,
    cache_control: { type: "ephemeral" }  // Caches for 5 minutes (default)
  }
]
```

**Cost impact:**
- Without caching: ~$0.15/user/month at 10 interactions
- With caching: ~$0.02–0.04/user/month (90% savings on repeated system prompt)

---

## CONVERSATION MANAGEMENT

### History Persistence
All conversations are stored in the database linked to the founder's project. The full conversation history is sent on every API call so the AI maintains continuity within a session and across sessions.

**Database table:** `ai_conversations`
```
id            — UUID
user_id       — FK to users
project_id    — FK to brand_projects
role          — "user" | "assistant"
content       — message text
created_at    — timestamp
```

### History Limits
Sending full history indefinitely will increase token costs over time. Implement a rolling window:
- Send last 20 messages of conversation history
- For very long conversations, summarize older messages before including them

### Rate Limiting
Set reasonable per-user message limits to control API costs:
- **Suggested limit:** 50 messages/month (well above normal usage)
- **Warning at:** 40 messages — show subtle indicator "10 messages remaining this month"
- **At limit:** Show message with reset date
- **Reset:** 1st of each month (aligned with billing cycle)

---

## UI ARCHITECTURE

### Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER (fixed)                                      │
│  "AI Strategic Assistant" · [Brand Name] badge       │
│  "Knows your brand strategy deeply"                  │
│                              [Clear Conversation]    │
├─────────────────────────┬───────────────────────────┤
│                         │  CONTEXT PANEL            │
│  CONVERSATION AREA      │  (collapsible right side) │
│  (scrollable)           │                           │
│                         │  Brand Context Active ✓   │
│  [AI messages]          │  ─────────────────────    │
│  [User messages]        │  ✓ Purpose                │
│                         │  ✓ Vision                 │
│                         │  ✓ Mission                │
│                         │  ✓ Values                 │
│                         │  ✓ Audience Profile       │
│                         │  ✓ Positioning            │
│                         │  ✓ Personality            │
│                         │  ✓ Tone of Voice          │
│                         │                           │
│                         │  [View Strategy →]        │
├─────────────────────────┴───────────────────────────┤
│  QUICK ACTIONS (scrollable chips)                    │
│  [Review my copy] [Campaign idea] [Check brand]      │
│  [Positioning advice] [Write in my voice]            │
├─────────────────────────────────────────────────────┤
│  MESSAGE INPUT (fixed bottom)                        │
│  ┌─────────────────────────────────────────────┐    │
│  │ Ask anything about your brand...            │    │
│  └─────────────────────────────────────────────┘    │
│                                          [SEND →]   │
│  Messages: 12 / 50 this month  ████████░░░░         │
└─────────────────────────────────────────────────────┘
```

### Message Types

**User message:**
- Right-aligned bubble
- Founder's initial or avatar
- Timestamp (hover to reveal)

**AI message:**
- Left-aligned, no bubble (feels editorial, not chat-app)
- Stage logomark
- Formatted markdown rendered (bold, lists, headers work)
- Timestamp (hover)
- [Copy] icon on hover
- No "typing" indicator — use streaming instead

**System message:**
- Centered, small, muted
- Examples: "Conversation started", "Strategy updated — context refreshed"

### Empty State (First Visit)

When no messages yet, show:

```
─────────────────────────────────────────────────
[Stage mark]

I know your brand deeply.

Ask me anything — from positioning questions 
to reviewing copy to planning a campaign.

─────────────────────────────────────────────────

Suggested:

[Help me write my About page]
[Review this headline]
[Campaign idea for my audience]
[What's my core differentiator?]
[Write a tagline in my brand voice]
```

### Quick Action Chips

Persistent row above the input. Scrollable on mobile. Pre-fill the input and optionally auto-send.

| Chip Label | Pre-fills input with |
|---|---|
| Review my copy | "Review this for brand consistency: [paste here]" |
| Campaign idea | "Generate a campaign strategy brief for this month" |
| Check brand consistency | "Here's some copy I wrote. Is it on-brand? [paste here]" |
| Positioning advice | "Help me explain my positioning for [context]" |
| Write in my voice | "Write [type of content] in my brand voice" |
| Who am I speaking to? | "Remind me who my ideal customer is and what matters to them" |

---

## RESPONSE STREAMING

The AI response should stream word-by-word rather than appearing all at once. This:
- Feels faster and more responsive
- Matches how AI assistants feel "live"
- Reduces perceived wait time

Implementation uses Server-Sent Events (SSE) or WebSockets. Claude API supports streaming via the `stream: true` parameter.

```javascript
const stream = await anthropic.messages.stream({
  model: "claude-sonnet-4-6",
  max_tokens: 1000,
  system: systemPrompt,
  messages: conversationHistory
});

for await (const chunk of stream) {
  // Append chunk.delta.text to the message in real time
  updateMessageInUI(chunk.delta.text);
}
```

---

## MONTHLY CAMPAIGN STRATEGY INTEGRATION

Once per month, the Brand Pulse report includes a Campaign Idea of the Month. This is surfaced in the assistant with a CTA:

> "Ask your AI assistant about this →"

Clicking this pre-fills the assistant input with:
> "Tell me more about the [Campaign Name] idea from my brand pulse. Build it into a full campaign brief."

This creates a direct loop between the Brand Pulse and the AI Assistant — making both features more valuable together.

---

## ERROR STATES

| Error | What to show |
|---|---|
| API timeout | "That took too long. Try again." + [Retry] button |
| API error | "Something went wrong on our end. Try again." + [Retry] |
| Rate limit hit | "You've reached your monthly message limit. Resets on [date]." |
| Strategy not generated | Redirect to discovery flow with message: "Complete your brand discovery to unlock the AI Assistant" |
| Empty message sent | Disable send button when input is empty — don't allow submission |

---

## FEATURE FLAGS & STATES

| State | What the founder sees |
|---|---|
| `strategy_incomplete` | Nav item locked. Tooltip: "Complete your discovery first." |
| `strategy_generating` | Nav item shows spinner. "Your strategy is generating..." |
| `strategy_complete` | Full assistant unlocked. |
| `subscription_cancelled` | Assistant visible but locked. "Reactivate to continue." |
| `rate_limit_reached` | Input disabled. Message count shows 50/50. Reset date shown. |

---

## COST ANALYSIS

**Model:** claude-sonnet-4-6 (recommended)
**Pricing:** $3.00 input / $15.00 output per million tokens

**Per interaction estimate:**
- System prompt (with strategy doc): ~2,000–3,000 tokens (cached after first call)
- Conversation history (rolling 20): ~1,500 tokens average
- User message: ~100–300 tokens
- AI response: ~300–600 tokens

**Monthly cost per user (10 interactions, with caching):**
- Cache miss (first call): ~$0.02
- Cache hits (subsequent calls): ~$0.002 each
- **Total: ~$0.02–0.04/user/month**

**At 100 subscribers:**
Total monthly AI assistant cost: ~$2–4

This is negligible at $99/user/month revenue.

---

## BUILD PRIORITY

The AI Strategic Assistant is **Priority 6** in the MVP build sequence (Step 11 in Phase 3).

It is built after:
1. Auth + Stripe
2. Discovery form
3. RAG analysis
4. Strategy document generation
5. Founder dashboard

It comes before:
- Call booking
- Visual identity request
- Brand pulse

**Rationale:** The assistant is the primary retention feature. It justifies the ongoing subscription more than any other feature after the strategy document itself. Build it as soon as the dashboard exists.

---

## WHAT MAKES IT DIFFERENT FROM A GENERIC AI

This is the most important thing to communicate to founders — and to preserve in the build.

| Generic AI | Stage AI Assistant |
|---|---|
| Knows nothing about your brand | Has your complete strategy document |
| Gives generic brand advice | Gives advice specific to your positioning |
| Can't review copy against your voice | Reviews against your actual brand voice guide |
| Campaign ideas are generic | Campaigns are built on your actual audience profile |
| Resets every conversation | Persistent context across all sessions |
| Anyone gets the same answer | Your answer is unique to your brand |

The AI Assistant is not a feature. It is the reason a founder doesn't cancel.

---

## FUTURE ENHANCEMENTS (POST-MVP)

These are not in scope for MVP but should be considered in the roadmap:

**Phase 2:**
- File upload — founder can upload images or docs for review
- Voice input — speak your question, AI responds
- Export conversation — download key insights from a chat session

**Phase 3:**
- AI notices when the founder's answers start to diverge from their strategy and flags it proactively
- Automatic monthly brand health check: "Based on your recent questions, here's what I'm noticing about your brand..."
- Integration with social analytics — paste in post performance data, AI advises on brand-content alignment

---