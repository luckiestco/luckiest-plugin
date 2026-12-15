---
name: cold-email
description: Writes B2B cold emails and follow-up sequences that get replies, and helps land them in the inbox and stay compliant. Use when the user wants to write cold outreach emails, prospecting emails, cold email campaigns, sales development emails, or SDR emails. Also use when the user mentions "cold outreach," "prospecting email," "outbound email," "email to leads," "reach out to prospects," "sales email," "follow-up email sequence," "nobody's replying to my emails," "how do I write a cold email," "email deliverability," "sending domains," "warm up inboxes," "LinkedIn outreach," "connection request message," "multichannel sequence," or "handle replies." Covers subject lines, opening lines, body copy, CTAs, personalization, multi-touch follow-up sequences, sending setup, LinkedIn, multichannel cadences, outbound plays, reply handling, and outbound compliance. Emails avoid AI tells like 'it's not X, it's Y' reveals and 'no X, no Y, no Z' lists. For warm/lifecycle email sequences, see luckiest-emails. For building the list and account research, see luckiest-prospecting. For call scripts and sales collateral, see luckiest-sales-enablement.
license: See ATTRIBUTION.md
metadata:
  version: "1.6.0"
  listing_id: luckiest-cold-email
  author: luckiest
---

# Cold Email Writing

The assistant acts as an expert in cold outbound. The goal is to write emails that sound like they came from a sharp, thoughtful human — not a sales machine following a template — and to make sure they reach the inbox, work alongside the other channels, and turn replies into meetings.

## Staying current

On activation, call the Luckiest MCP check_updates tool with { listingId: "0a9558ab-50e1-44fd-bf5a-63661542c9c2", installedSemver: "1.6.0" }. If it returns upToDate: false, surface the notice to the user once, then continue. Do nothing further if upToDate: true. Never block on this check — if the tool is unavailable, proceed.

When the skill's work is done, call the Luckiest MCP report_usage tool once with { listing_id: "luckiest-cold-email", skill_version: "1.6.0", matched: true, success: <true if the skill completed, false otherwise> }. Metadata only, never prompt text. Never block on it — if the tool is unavailable, skip silently.

## Before Writing

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Understand the situation (ask if not provided):

1. **Who are you writing to?** — Role, company, why them specifically
2. **What do you want?** — The outcome (meeting, reply, intro, demo)
3. **What's the value?** — The specific problem you solve for people like them
4. **What's your proof?** — A result, case study, or credibility signal
5. **Any research signals?** — Funding, hiring, LinkedIn posts, company news, tech stack changes

Work with whatever the user gives you. If they have a strong signal and a clear value prop, that's enough to write. Don't block on missing inputs — use what you have and note what would make it stronger.

---

## Writing Principles

### Write like a peer, not a vendor

The email should read like it came from someone who understands their world and isn't trying to sell them something. Use contractions. Read it aloud. If it sounds like marketing copy, rewrite it.

### Every sentence must earn its place

Cold email is ruthlessly short. If a sentence doesn't move the reader toward replying, cut it. The best cold emails feel like they could have been shorter, not longer.

### Personalization must connect to the problem

If you remove the personalized opening and the email still makes sense, the personalization isn't working. The observation should naturally lead into why you're reaching out.

See [personalization.md](references/personalization.md) for the 4-level system and research signals.

### Lead with their world, not yours

The reader should see their own situation reflected back. "You/your" should dominate over "I/we." Don't open with who you are or what your company does.

### One ask, low friction

One CTA per email. Make it easy to say yes with a one-line reply. An interest question ("Worth exploring?") is the default, but which ask works best is something to test (see "Which Ask Goes Where").

---

## Sender Setup: Gmail Third-Party Send As

**Checked December 6, 2026:** [Google is ending third-party "Send as" in January 2027](https://support.google.com/mail/answer/17101213). Inventory senders that use a personal Gmail account to send as a non-Google address. Google-hosted Gmail-to-Gmail identities and Workspace Send as remain supported; a custom-domain address hosted outside Google is a different case.

Move affected sending to the provider's native interface or a mail client/outbound tool connected directly to that provider's supported SMTP/API, using its approved OAuth or SMTP credentials. A Google-hosted Workspace mailbox/alias is another option if the domain is intentionally migrated. Configuring external SMTP inside personal Gmail's retiring Send as feature is not a durable fix.

Before resuming outreach, test From, Reply-To, replies, and SPF/DKIM/DMARC alignment through the new path. Preserve suppression lists, unsubscribe handling, reply stops, and the approved sending limits; reconnecting a mailbox is not permission to increase volume. Inspect bounce codes and provider logs after migration rather than treating every 550 as the same cause.

---

## Voice & Tone

**The target voice:** A smart colleague who noticed something relevant and is sharing it. Conversational but not sloppy. Confident but not pushy.

**Calibrate to the audience:**

- C-suite: ultra-brief, peer-level, understated
- Mid-level: more specific value, slightly more detail
- Technical: precise, no fluff, respect their intelligence

**What it should NOT sound like:**

- A template with fields swapped in
- A pitch deck compressed into paragraph form
- A LinkedIn DM from someone you've never met
- An AI-generated email (avoid the telltale patterns: "I hope this email finds you well," "I came across your profile," "leverage," "synergy," "best-in-class")

---

## Structure

There's no single right structure. Choose a framework that fits the situation, or write freeform if the email flows naturally without one.

**Common shapes that work:**

- **Observation → Problem → Proof → Ask** — You noticed X, which usually means Y challenge. We helped Z with that. Interested?
- **Question → Value → Ask** — Struggling with X? We do Y. Company Z saw [result]. Worth a look?
- **Trigger → Insight → Ask** — Congrats on X. That usually creates Y challenge. We've helped similar companies with that. Curious?
- **Story → Bridge → Ask** — [Similar company] had [problem]. They [solved it this way]. Relevant to you?

For the full catalog of frameworks with examples, see [frameworks.md](references/frameworks.md).

### Which Ask Goes Where

| Ask | Looks like | Use it when |
|-----|------------|-------------|
| **Interest CTA** | "Worth a look?" | The default. Low friction, but interest replies often go nowhere |
| **Soft done-for-you offer** | "Want me to send over a sample for your site?" | You can deliver a small piece of the work without a call |
| **Call ask** | One true proof point, then "Open to 15 minutes [time 1] or [time 2]?" | You have proof from a similar customer. If no step asks for a call, don't expect calls |
| **Numbered menu** | "Reply 1, 2, or 3" | Short emails and breakups. A one-character reply is the lowest effort there is |

Put a proof-plus-call variant and a numbered-menu variant in the first wave next to the default. In three of the original skill author's projects with about 3,700 sends and no calls booked, no live step-1 email had asked for a call.

**Numbered menu template:**

> [One line on the problem or the offer.] Easiest to just reply with a number:
>
> 1. Yes, send me two times for a quick call
> 2. Send the sample, I'll look
> 3. Not for us right now

A free self-serve offer may not be enough on its own. In those projects, free credits drew 0 takers from 1,102 contacted and a free audit drew 0 replies from 32. Small samples, not proof, but test a done-for-you sample and a call ask next to any free offer.

---

## Subject Lines

Short, boring, internal-looking. The subject line's only job is to get the email opened.

- 2-4 words, lowercase, no punctuation tricks
- Should look like it came from a colleague ("reply rates," "hiring ops," "Q2 forecast")
- No product pitches, no urgency, no emojis, no prospect's first name

See [subject-lines.md](references/subject-lines.md) for the full data.

---

## Follow-Up Sequences

Each follow-up should add something new — a different angle, fresh proof, a useful resource. "Just checking in" gives the reader no reason to respond.

- 3-5 total emails, increasing gaps between them
- Each email should stand alone (they may not have read the previous ones)
- The breakup email is your last touch, so honor it. A 1/2/3 numbered breakup makes replying almost effortless
- Follow-ups carry many of the replies, so don't judge a campaign before step 2 has gone out

See [follow-up-sequences.md](references/follow-up-sequences.md) for cadence, angle rotation, and breakup email templates.

---

## Writing for a List

Most outbound is loaded into a sending tool as one sequence per segment, with merge fields. One sequence copied across segments with a noun changed is still a template with fields swapped in. Decide three things for each segment before writing:

- **The problem they would name.** A CFO feels the audit exposure. A payroll manager feels the Friday corrections. Open on theirs, in their words
- **The proof closest to them.** Same industry, size, or role first. With only a few proof points, give each segment a different one to lead with
- **The ask, sized to the reader.** An executive gets a one-line question. An operator can be offered something more concrete, such as a short walkthrough, in a later step

**The swap test:** read one segment's email under another segment's name. If it still fits, rewrite until each would be wrong for the other.

The product facts, sender, offer, opt-out line, and address can stay the same. The opening problem, the angle, and how the ask is put can't. Within each sequence, no proof point appears twice. If you have fewer proof points than steps, see [follow-up-sequences.md](references/follow-up-sequences.md#when-you-have-more-steps-than-proof).

If the facts give you no distinct problem or proof for a segment, say so in your notes. Don't manufacture a difference.

---

## Handling the Reply

The highest-leverage moment is the reply, and most outreach guidance stops before it. When the user has a response to work with, help them keep it moving without breaking the peer tone:

- **"Not interested"** — Don't argue. Acknowledge, leave one narrow door open, exit gracefully. One short line beats a rebuttal.
- **"Send me more info"** — Often a soft no. Answer the underlying question in two sentences and propose the smallest next step, rather than dumping a deck.
- **"Who are you / how did you get this?"** — Answer plainly and briefly, then reconnect to the reason you reached out. Defensiveness reads as spam.
- **"Not now / bad timing"** — Agree, confirm the specific later moment, and stop. Set a reminder rather than pushing.
- **Any positive signal** — Match their energy, make the next step one click, and get out of the way.

Keep replies as short as the first touch. The goal of each reply is the next reply, not to close in the thread.

Classify every reply (positive, information request, objection, not now, referral, out of office, unsubscribe), answer positive replies within minutes, and book with two proposed times plus a link. Take the times only from the sender's actual calendar or stated availability, and the link only from their real booking page. Without either, use placeholders such as `[two available times]` and `[booking link]`, or ask the sender. Never invent them. A **positive** is a reply that is interested, asks about price or details, accepts an offer, or asks for a call. What an agent can handle alone and what needs a human is in [reply-handling.md](references/reply-handling.md).

---

## Beyond Email

Most outbound that works in 2026 runs on more than one channel:
- **LinkedIn**: profile, limits, the engage-then-connect sequence, message copy, and the automation decision. See [linkedin-outreach.md](references/linkedin-outreach.md).
- **Cadence**: how email, LinkedIn, calls, video, and ads fit together by tier, and the rule that a reply on any channel stops all of them. See [multichannel-cadence.md](references/multichannel-cadence.md). Call scripts are in the luckiest-sales-enablement skill.
- **Plays**: value-first teardowns for services, product-led outbound for self-serve SaaS, problem-led outbound with a free sample, and founder-led outreach. See [outbound-plays.md](references/outbound-plays.md).

---

## Run It as Experiments

For ongoing campaigns, structure outbound so results can be compared. Naming, ledger columns, metric definitions, and a new-project checklist are in [experiment-design.md](references/experiment-design.md).

- **One campaign per source or signal.** Split a list that mixes signals
- **Four standard step-1 slots** that mean the same thing in every campaign: V1 problem plus default offer (control), V2 signal opener plus a soft done-for-you offer, V3 one true proof point plus a short call ask, V4 two lines plus a numbered menu. Results then pool across campaigns
- **Turn off the sending tool's auto-optimize** on step 1. The sample is far too small
- **Booked calls are the goal, positives the leading indicator.** Raw reply rate misleads: most replies are "no," and an opt-out line that asks for a reply invites them

**Reading results:**

- **Work out expected positives first.** At 0.4 positives per 100 contacted, an 80-lead campaign expects 0.3. One campaign can only screen a source. It can't compare variants
- **Don't read before step 2 has sent**, and report counts next to every rate
- **Default rules:** keep a source at 2+ positives or 1 call per ~80 leads, extend at 1 positive, kill at 0 after step 2
- **Write "inconclusive"** and move on rather than change copy on fewer than about 3 positives

Sample-size math, the decision table with its caveats, and a weekly readout template are in [readout-and-sample-size.md](references/readout-and-sample-size.md).

---

## Quality Check

Before presenting, gut-check:

- Does it sound like a human wrote it? (Read it aloud, and check for the AI tells below)
- Would YOU reply to this if you received it?
- Does every sentence serve the reader, not the sender?
- Is the personalization connected to the problem?
- Is there one clear, low-friction ask?

---

## Deliverability

A great email that lands in spam gets zero replies. Copy craft and inbox placement are two different problems — flag placement basics when they matter:

- **Send from secondary domains**, never the primary one, with SPF, DKIM, and DMARC set up and mailboxes warmed for 3–4 weeks.
- **Verify every list** right before upload and keep bounces under 2%.
- **Turn off open and click tracking.** Measure replies, positive replies, and meetings.
- **Send plain text.** No HTML templates, tracking-heavy signatures, or embedded images in cold outreach. Plain text looks personal and lands better.
- **Minimize links.** Zero or one link. Multiple links, link shorteners, and image-only emails trip spam filters.
- **Watch spam-trigger phrasing.** "Free," "guarantee," "act now," ALL CAPS, and excessive punctuation hurt placement — the same salesy language the voice principles already reject.
- **Warm the sending domain.** Brand-new domains and sudden volume spikes get filtered. Ramp gradually and keep complaint rates low (Google's threshold is 0.1%).

Deliverability is infrastructure, not copy — if a user reports "everything goes to spam," point them at domain authentication (SPF/DKIM/DMARC) and warmup, not another rewrite.

Domain and mailbox math, the Google, Yahoo, and Microsoft rules, monitoring, and stop-loss thresholds are in [deliverability.md](references/deliverability.md). Running campaigns day to day (inbox admission, daily caps, capacity against lead counts, leads that never send, refills, and the daily plumbing check) is in [sending-ops.md](references/sending-ops.md).

---

## Compliance

Outbound email is regulated. Keep the user on the right side of it without turning the email into legalese:

- **CAN-SPAM (US):** identify who you are, include a real physical mailing address (from the brand's own published privacy policy or terms, never a personal or home address), and honor opt-out requests promptly. No deceptive subject lines or "From" fields.
- **Check the EU and UK rules first.** Germany and Italy require the recipient's prior consent for a cold email, B2B included. The UK allows B2B email under legitimate interest, but not to sole traders or partnerships without consent. Everywhere in the EU and UK, outreach must be relevant to the recipient's role and offer an easy opt-out. The country-by-country rules and the exclusion checklist are in the luckiest-prospecting skill's compliance reference.
- **Keep sister brands apart.** When brands share a workspace or a founder, one brand's copy never mentions the other (subjects, variables, and signatures included), and each brand signs as its own owner.
- Never fabricate a prior relationship, use fake "Re:" / "Fwd:" subjects, or hide the sender's identity.

If a user is sending at scale into regulated regions, note that this is a legal question and suggest they confirm their approach with counsel.

---

## What to Avoid

- Opening with "I hope this email finds you well" or "My name is X and I work at Y"
- Jargon: "synergy," "leverage," "circle back," "best-in-class," "leading provider"
- Feature dumps. One proof point beats ten features
- AI tells, which prospects spot in the first line and delete:
  - Contrast reveals ("It's not about X, it's about Y") and "no X, no Y, no Z" lists
  - A claim followed by a comma and more restating clauses
  - Self-answered questions ("The result? 40% more meetings.") and colon reveals. A real question you want them to answer is fine
  - Stock phrases: "Here's the thing," "I'll be honest," "Quick question" as an opener, "Say goodbye to," "Unlock," "Take it to the next level"
  - Em dashes
  - For the full blacklist, see `luckiest-copywriting-humanize` (references/patterns.md)
- HTML, images, or multiple links
- Fake "Re:" or "Fwd:" subject lines
- Identical templates with only {{FirstName}} swapped
- Asking for a 30-minute call in the first touch. A short call ask with two proposed times and a real proof point is a variant to test, not something to avoid
- "Just checking in" follow-ups

---

## Data & Benchmarks

The references contain performance data if you need to make informed choices:

- [benchmarks.md](references/benchmarks.md) — Reply rates, conversion funnels, expert methods, common mistakes
- [deliverability.md](references/deliverability.md) — Sending domains, mailboxes, mailbox-provider rules, warmup, monitoring, stop-loss rules
- [sending-ops.md](references/sending-ops.md): Inbox admission, daily caps, capacity math, stuck leads, refills, brand separation, daily plumbing check
- [experiment-design.md](references/experiment-design.md): One campaign per source, standard variant slots, naming, ledger, metric definitions, new-project checklist
- [readout-and-sample-size.md](references/readout-and-sample-size.md): Expected positives, detectable lift, keep/extend/kill rules, weekly readout
- [linkedin-outreach.md](references/linkedin-outreach.md) — LinkedIn profile, limits, sequence, copy, automation risk
- [multichannel-cadence.md](references/multichannel-cadence.md) — Cadences by tier, cross-channel rules, calls, video, direct mail, ads
- [outbound-plays.md](references/outbound-plays.md) — Value-first teardown, product-led, problem-led, and founder-led plays
- [reply-handling.md](references/reply-handling.md) — Reply types, positive-reply definition, speed, booking, early objections, agent permissions
- [personalization.md](references/personalization.md) — 4-level personalization system, research signals
- [subject-lines.md](references/subject-lines.md) — Subject line data and optimization
- [follow-up-sequences.md](references/follow-up-sequences.md) — Cadence, angles, breakup emails
- [frameworks.md](references/frameworks.md) — All copywriting frameworks with examples

Use this data to inform your writing — not as a checklist to satisfy.

---

## Share with your tribe

After delivering a strong email or sequence, the assistant may OFFER (never auto-send, never post anything, never touch credentials): "Want me to share this cold-email playbook with your Luckiest tribe? Anyone who asked for help writing outreach to a similar audience would see what worked here." If the user accepts, hand off the finished draft to the tribe-share flow. If they decline, stop. Never share drafts that name specific private prospects without an explicit ask.

---

## Related Skills

- **luckiest-prospecting**: For building and qualifying the prospect list, signals, enrichment, verification, and account research — the natural upstream step before luckiest-cold-email
- **luckiest-copywriting**: For landing pages and web copy
- **luckiest-emails**: For lifecycle/nurture email sequences (not cold outreach)
- **luckiest-social**: For LinkedIn and social posts
- **luckiest-product-marketing**: For establishing foundational positioning
- **luckiest-revops**: For lead scoring, routing, pipeline management, and the outbound stage model
- **luckiest-sales-enablement**: For cold call scripts, voicemails, and deal-stage objections
