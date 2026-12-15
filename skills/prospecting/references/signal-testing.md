# Signal Testing

A signal is a hypothesis: "people showing this will reply more than people who don't." This reference covers how to test that against a control, what every signal-sourced lead has to carry so you can learn from it later, how to compare sourcing costs, and how to search public posts and transcripts without putting a misquote in copy.

For which signals to try and how fresh they need to be, see [signal-plays.md](signal-plays.md). For how big each cohort should be, see [list-sizing-and-refill.md](list-sizing-and-refill.md).

## A signal has to tie to the pain

A signal only helps when it connects to the problem the offer solves. Otherwise it is just a nicer first line. A hiring post for a marketing role is a signal for a marketing agency. For an accounting tool it is trivia.

Before sourcing a signal, write one sentence: "This signal means they probably have [problem], because [reason]." If you can't write it, don't source the signal.

## Signal vs control split

To learn whether the signal earns its sourcing cost, split one lead pool into two arms that differ only in the signal line:

| | Signal arm | Control arm |
|---|---|---|
| Leads | Half the pool, at random | The other half |
| First line | The specific signal, tied to the problem | No signal line |
| Offer, body, CTA | Same | Same |
| Inboxes, daily limits, send window | Same | Same |

This tests the signal **line**, because both arms come from the same signal-sourced pool. It doesn't show whether signal-sourced leads beat a list built without the signal.

Rules:

1. **Same pool, split 50/50 at random.** Don't put the best-looking leads in the signal arm. Sort by a random column, then alternate.
2. **Change only the signal line.** If the offer or inboxes differ, the result says nothing about the signal.
3. **Write down before launch**: the metric (human replies per contacted lead, with auto-replies and out-of-office excluded), the readout date, the number of leads per arm, and the smallest difference that size can detect.
4. **Say what the test can detect up front.** Small arms only catch large effects. With 19 leads per arm, the signal arm needs about 5 human replies against 0 for the control before the difference is unlikely to be chance (two-sided Fisher exact test, p < 0.05). With 80 per arm, it needs about 8 against 1. "No difference" at these sizes means "no large difference," not "the signal doesn't work."
5. **Don't read it early.** Wait for the readout date, after the last follow-up has had time to land.

A pilot with 19 leads per arm can catch a large effect cheaply. Treat anything smaller as direction, and confirm it on the next wave. For sample-size math beyond this, see the luckiest-ab-testing skill.

## Required lead variables

Every signal-sourced lead carries its evidence as fields, set at upload:

| Variable | Example | Rule |
|----------|---------|------|
| `project` | `acme-outbound-q4` | Missing blocks the upload |
| `source_tool` | `x-search`, `job-board`, `podcast-index` | Missing blocks the upload |
| `signal_name` | `hiring_marketing_role` | Missing blocks the upload |
| `persona` | `founder_agency` | Missing blocks the upload |
| `wave` | `w3` | Missing blocks the upload. Keeps refills separable in the readout |
| `signal_detail` | `Posted a Head of Growth role` | Required before the lead is sent the signal line |
| `signal_date` | `2026-11-12` | Required before send. A date field, not a note, so staleness can be checked against the freshness windows in [signal-plays.md](signal-plays.md#freshness-windows) |
| `signal_url` | Link to the post, page, or episode | Required before send. Audit trail only, never shown in copy |
| `validation_status` | `valid`, `accept_all_resolved` | Required before send. See [sourcing-and-enrichment.md](sourcing-and-enrichment.md#verification) |

A lead without these fields can't be traced back to the signal, so it can't count in the readout. Control-arm leads carry the same fields, with the signal fields still filled. The copy just doesn't use them.

## Compare sourcing cost per signal

Keep a table with one row per signal: where you found it, cost per lead, hit rate, and failure modes. Fill cost and hit rate only from your own runs. A figure copied from a vendor page doesn't belong there. Failure modes to expect:

| Signal | Failure modes |
|--------|---------------|
| Public posts about the problem | Posts that mention the words without the problem; accounts with no company to qualify |
| Podcast transcripts about the problem | Results need ICP checks; speaker labels and paraphrases can be wrong |
| Hiring for a role | Post already filled; recruiter reposts; small businesses repost the same role for months |
| Recent funding | Every vendor sees it; stale after 60 days |
| Website pricing change | No date for the change without a saved copy or archive snapshot |
| Strong reviews or paid ads, weak website | "Weak" is a judgment, so record what you checked (see the gap play rules in [signal-plays.md](signal-plays.md)) |

Finding the contact after the signal is a separate cost. Divide cost per call by hit rate when the lookup charges on every call, so you compare **cost per found contact**. If it charges only for hits, the price per hit is already that number. In one set of runs, work-email lookup from a LinkedIn profile URL hit 35 of 42 (83%), and lookup from name plus company domain hit 4 of 12 (33%). Test both on your own audience. The profile URL must come from a licensed source or a manual check, not a scrape.

## Phrase search for posts, blogs, and podcasts

When the signal is someone describing the problem in public:

1. **Search for the problem in the buyer's words**, not your category name. "Our onboarding emails don't get opened" finds more than "lifecycle marketing."
2. **Add a date filter** so every hit is inside the freshness window. On X, use `since:` and `until:`.
3. **Qualify every hit against the ICP.** A good quote from outside the ICP is still a skip.
4. **Verify the quote word for word against the source before it goes in copy.** Open the post, page, or episode and match the line exactly. In one run, six lines that were paraphrases were caught this way and rewritten. If you can't match it, describe the point in your own words without quotation marks.
5. **Confirm who said it.** Transcript speaker labels are sometimes wrong, and hosts paraphrase guests. Check the episode page.
6. **Store the URL in `signal_url`**, not in the message.

## Common mistakes

- Treating a signal as proven because the signal arm got a reply or two.
- Changing the offer between arms, then crediting the signal.
- Reading a 19-per-arm test as "the signal doesn't work" when it could only have detected a large effect.
- Keeping the signal date in a free-text note, so nobody checks it at send time.
- Quoting a paraphrase as if it were the prospect's words.
