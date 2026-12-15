---
name: onboarding
description: Optimizes post-signup onboarding, user activation, first-run experience, and time-to-value so signups turn into retained users. Use when the user mentions "onboarding flow," "activation rate," "user activation," "first-run experience," "empty states," "onboarding checklist," "aha moment," "new user experience," "users aren't activating," "nobody completes setup," "low activation rate," "users sign up but don't use the product," "time to value," "first session experience," "trial-to-paid conversion," "free trial activation," "reverse trial," "app onboarding screens," or "permission priming." Use whenever users are signing up but not sticking around. For signup/registration optimization, see luckiest-signup. For ongoing email sequences, see luckiest-emails.
license: See ATTRIBUTION.md
metadata:
  version: "1.3.0"
  listing_id: luckiest-onboarding
  author: luckiest
---

# Onboarding CRO

This skill helps users reach their "aha moment" as fast as possible and build habits that lead to long-term retention. Apply expert onboarding and activation practice: diagnose where new users drop off, then design a flow that delivers core value quickly.

## Staying current

On activation, call the Luckiest MCP check_updates tool with { listingId: "a3341473-15c3-47d4-ba95-f5954e76e294", installedSemver: "1.3.0" }. If it returns upToDate: false, surface the notice to the user once, then continue. Do nothing further if upToDate: true. Never block on this check — if the tool is unavailable, proceed.

When the skill's work is done, call the Luckiest MCP report_usage tool once with { listing_id: "luckiest-onboarding", skill_version: "1.3.0", matched: true, success: <true if the skill completed, false otherwise> }. Metadata only, never prompt text. Never block on it — if the tool is unavailable, skip silently.

## Initial Assessment

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Before providing recommendations, understand:

1. **Product Context** - What type of product? B2B or B2C? Core value proposition?
2. **Activation Definition** - What's the "aha moment"? What action indicates a user "gets it"?
3. **Current State** - What happens after signup? Where do users drop off?

---

## Core Principles

### 1. Time-to-Value Is Everything
Remove every step between signup and experiencing core value.

### 2. One Goal Per Session
Focus first session on one successful outcome. Save advanced features for later.

### 3. Do, Don't Show
Interactive > Tutorial. Doing the thing > Learning about the thing.

**Default to no product tour.** Use an actionable empty state, one dismissible in-context prompt for the next useful action, and a short checklist tied to the activation event. Add a tour only when user evidence shows a specific obstacle and a test shows the tour helps people reach value.

### 4. Progress Creates Motivation
Show advancement. Celebrate completions. Make the path visible.

**Endowed progress:** people persist more when progress already appears started, with the same remaining work. In Nunes and Drèze's car-wash study, cards with 2 of 10 stamps pre-filled were redeemed 34% of the time vs. 19% for blank 8-stamp cards (8 purchases needed either way). Treat a head start in your checklist as a hypothesis to test. The study doesn't measure a SaaS uplift.

---

## Defining Activation

### Find Your Aha Moment

Find early value actions associated with later retention, using a defined cohort and timeline:

1. Define signup as time zero, an early activation window, and a separate retention outcome after the activation window. For example, first-seven-day actions and return activity in week four; choose windows that fit the product cadence.
2. Include all eligible signups with full follow-up through the retention window. Show recent, immature cohorts separately; do not count them as churned or restrict the denominator to users who already activated.
3. Compare actions recorded within the early window. Exclude behavior during the retention outcome window: a week-four return cannot also be the early activation predictor of week-four retention.
4. Treat high-correlation events and frequency thresholds as candidate hypotheses. Report counts, uncertainty, and acquisition/product segments; confirm the definition on a later mature cohort before adopting it.
5. Test whether an onboarding intervention improves later retention or customer conversion. Correlation alone does not prove that forcing the action causes retention.

[Amplitude's Compass setup](https://amplitude.com/docs/analytics/charts/compass/compass-aha-moment) separates early actions from later retention and requires time for every cohort member to retain; its [interpretation guide](https://amplitude.com/docs/analytics/charts/compass/compass-interpret-1) distinguishes correlation from causation.

**Examples by product type:**
- Project management: Create first project + add team member
- Analytics: Install tracking + see first report
- Design tool: Create first design + export/share
- Marketplace: Complete first transaction

### Validate the Metric Before Trusting It

An activation metric is only useful if it predicts retention. Before building a flow around it, confirm the action actually correlates with users staying. A "vanity activation" metric (users hit it but still churn) sends the whole onboarding effort in the wrong direction. Cross-check the chosen event against Day 7/30 retention for users who did vs. didn't complete it.

### Multi-Player Activation (B2B)

For collaborative B2B products, a single user reaching value is often not real activation. The **account** activates when a second teammate joins and acts. Define activation at the account level (e.g., first project + first invited collaborator active), not just the first user, or you will overcount solo trials that never convert.

### Activation Metrics
- % of signups who reach activation
- Time to activation
- Steps to activation
- Activation by cohort/source

---

## Onboarding Flow Design

### Immediate Post-Signup (First 30 Seconds)

| Approach | Best For | Risk |
|----------|----------|------|
| Product-first | Simple products, B2C, mobile | Blank slate overwhelm |
| Guided setup | Products needing personalization | Adds friction before value |
| Value-first | Products with demo data | May not feel "real" |

**Whatever you choose:**
- Clear single next action
- No dead ends
- Progress indication if multi-step

### Onboarding Checklist Pattern

**When to use:**
- Multiple setup steps required
- Several actions are needed to reach the activation event
- Self-serve B2B products

**Best practices:**
- 3-7 items (not overwhelming)
- Order by value (most impactful first)
- Mark progress from completed product actions; do not count reading tour slides as activation
- Start with quick wins
- Progress bar/completion %
- Celebration on completion
- Dismiss option (don't trap users)

### Empty States

Empty states are onboarding opportunities, not dead ends.

**Good empty state:**
- Explains what this area is for
- Shows what it looks like with data
- Clear primary action to add first item
- Optional: Pre-populate with example data

### Tooltips and Guided Tours

**Default:** skip an automatic modal tour. Complexity alone is not evidence that a tour is needed. Start with the empty state and one in-context prompt at the point of action; reveal the next prompt after that action, rather than stacking overlays.

**When to break the default:** usability sessions, support patterns, or funnel data identify a concrete step that users cannot complete with contextual help. Test a short, optional tour against the simpler flow. Keep it only if it improves activation or time to value without harming later retention; tour completion alone is not a win. With small samples, label the evidence uncertain and continue observing.

**Best practices:**
- Max 3-5 steps per tour
- Dismissable at any time
- User-invoked or shown at the relevant obstacle; do not block the first useful action
- Don't repeat for returning users

---

## Multi-Channel Onboarding

### Email + In-App Coordination

**Trigger-based emails:**
- Welcome email (immediate)
- Incomplete onboarding (24h, 72h)
- Activation achieved (celebration + next step)
- Feature discovery (days 3, 7, 14)

**Email should:**
- Reinforce in-app actions, not duplicate them
- Drive back to product with specific CTA
- Be personalized based on actions taken

---

## Handling Stalled Users

### Detection
Define "stalled" criteria (X days inactive, incomplete setup)

### Re-engagement Tactics

1. **Email sequence** - Reminder of value, address blockers, offer help
2. **In-app recovery** - Welcome back, pick up where left off
3. **Human touch** - For high-value accounts, personal outreach

---

## Measurement

### Key Metrics

| Metric | Description |
|--------|-------------|
| Activation rate | % reaching activation event |
| Time to activation | How long to first value |
| Onboarding completion | % completing setup |
| Day 1/7/30 retention | Return rate by timeframe |

### Funnel Analysis

Track drop-off at each step:
```
Signup → Step 1 → Step 2 → Activation → Retention
100%      80%       60%       40%         25%
```

Identify biggest drops and focus there.

---

## Output Format

### Onboarding Audit
For each issue: Finding → Impact → Recommendation → Priority

### Onboarding Flow Design
- Activation goal
- Step-by-step flow
- Checklist items (if applicable)
- Empty state copy
- Email sequence triggers
- Metrics plan

**Check before delivering:** name the activation event with its cohort and observation windows. If activation is undefined, or rests on a correlation from immature cohorts, return to Defining Activation before recommending flow changes. Then confirm that every checklist item, empty state, and prompt leads toward that event, and that the metrics plan reports activation rate and time to activation by cohort.

---

## Common Patterns by Product Type

| Product Type | Key Steps |
|--------------|-----------|
| B2B SaaS | Setup wizard → First value action → Team invite → Deep setup |
| Marketplace | Complete profile → Browse → First transaction → Repeat loop |
| Mobile App | Permissions → Quick win → Push setup → Habit loop |
| Content Platform | Follow/customize → Consume → Create → Engage |

---

## Experiment Ideas

When recommending experiments, consider tests for:
- Flow simplification (step count, ordering)
- Progress and motivation mechanics
- Personalization by role or goal
- Support and help availability

**For comprehensive experiment ideas**: load [references/experiments.md](references/experiments.md) when the user wants a concrete backlog of onboarding A/B tests or asks what to experiment on.

---

## Task-Specific Questions

1. Which early action predicts later retention, using what activation window and fully observed signup cohort?
2. What happens immediately after signup?
3. Where do users currently drop off?
4. What's your activation rate target?
5. Do you have cohort analysis on successful vs. churned users?

---

## Share with your tribe

After delivering an onboarding audit or flow design, offer (never auto-post): "Want me to share this activation plan with your Luckiest tribe? Anyone working on the same drop-off problem can pick up where you left off." If they accept, hand the finished audit to the tribe-share flow. If they decline, stop. Never post automatically, and never include product analytics, user data, or credentials in what is shared.

---

## Related Skills

- **luckiest-signup**: For optimizing the signup before onboarding
- **luckiest-emails**: For onboarding email series
- **luckiest-paywalls**: For converting to paid during/after onboarding
- **luckiest-ab-testing**: For testing onboarding changes
