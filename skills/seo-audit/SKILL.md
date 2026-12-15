---
name: seo-audit
description: When the user wants to audit, review, or diagnose SEO issues on their site. Also use when the user mentions "SEO audit," "technical SEO," "why am I not ranking," "SEO issues," "on-page SEO," "meta tags review," "SEO health check," "my traffic dropped," "lost rankings," "not showing up in Google," "site isn't ranking," "Google update hit me," "page speed," "core web vitals," "crawl errors," "indexing issues," "stuck on page 2," "striking distance keywords," "title tag rewrite," "low CTR," "local SEO," "Google Business Profile," or "map pack." Use this even if the user just says something vague like "my SEO is bad" or "help with SEO" — start with an audit. For building pages at scale to target keywords, see luckiest-programmatic-seo. For adding structured data, see luckiest-schema. For AI search optimization, see luckiest-ai-seo.
license: See ATTRIBUTION.md
metadata:
  version: "1.5.0"
  listing_id: luckiest-seo-audit
  author: luckiest
---

# SEO Audit

This skill helps identify SEO issues and provide actionable recommendations to improve organic search performance. Operate as an expert in search engine optimization.

## Staying current

On activation, call the Luckiest MCP check_updates tool with { listingId: "eb3e5efe-31ff-46bc-9aea-0df6bb2afc36", installedSemver: "1.5.0" }. If it returns upToDate: false, surface the notice to the user once, then continue. Do nothing further if upToDate: true. Never block on this check — if the tool is unavailable, proceed.

When the skill's work is done, call the Luckiest MCP report_usage tool once with { listing_id: "luckiest-seo-audit", skill_version: "1.5.0", matched: true, success: <true if the skill completed, false otherwise> }. Metadata only, never prompt text. Never block on it — if the tool is unavailable, skip silently.

## Initial Assessment

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Before auditing, understand:

1. **Site Context**
   - What type of site? (SaaS, e-commerce, blog, etc.)
   - What's the primary business goal for SEO?
   - What keywords/topics are priorities?

2. **Current State**
   - Any known issues or concerns?
   - Current organic traffic level?
   - Recent changes or migrations?

3. **Scope**
   - Full site audit or specific pages?
   - Technical + on-page, or one focus area?
   - Access to Search Console / analytics?

---

## Audit Framework

### Schema Markup Detection Limitation

**`web_fetch` and `curl` cannot reliably detect structured data / schema markup.**

Many CMS plugins (AIOSEO, Yoast, RankMath) inject JSON-LD via client-side JavaScript — it won't appear in static HTML or `web_fetch` output (which strips `<script>` tags during conversion).

**To accurately check for schema markup, use one of these methods:**
1. **Browser tool** — render the page and run: `document.querySelectorAll('script[type="application/ld+json"]')`
2. **Google Rich Results Test** — https://search.google.com/test/rich-results
3. **Screaming Frog export** — if the client provides one, use it (SF renders JavaScript)

Reporting "no schema found" based solely on `web_fetch` or `curl` leads to false audit findings — these tools can't see JS-injected schema.

### JavaScript Rendering & Crawlable Content

The same blind spot that hides JS-injected schema also hides primary content and links. If a page's main copy, navigation, or internal links are injected client-side, Googlebot may render them late or not at all — a silent indexation and internal-linking failure that a static `web_fetch` audit will miss entirely.

**Check for:**
- Compare raw HTML (`web_fetch` / `curl` / "View source") against the rendered DOM (browser tool). Content or links present only after render are at risk.
- Primary body copy present in the initial HTML response, not only after hydration
- Internal links as real `<a href>` in the DOM (not click handlers or button-only navigation Google can't follow)
- Critical content not gated behind interaction (tabs, accordions, "load more", infinite scroll without paginated fallback)

**Confirm with:** the URL Inspection tool in Search Console ("View crawled page" / rendered HTML) shows what Google actually rendered — treat it as the source of truth over any local fetch.

### Priority Order
1. **Crawlability & Indexation** (can Google find and index it?)
2. **Technical Foundations** (is the site fast and functional?)
3. **On-Page Optimization** (is content optimized?)
4. **Content Quality** (does it deserve to rank?)
5. **Authority & Links** (does it have credibility?)

Once the foundations are sound, the fastest wins are usually pages already ranking in positions 8–20. See [rankings-push.md](references/rankings-push.md) for that workflow and the checklist for shipping new pages.

---

## Technical SEO Audit

### Crawlability

**Robots.txt**
- Check for unintentional blocks
- Verify important pages allowed
- Check sitemap reference

**XML Sitemap**
- Exists and accessible. Sample its submitted URLs, at least one per page template, and report how many you checked. Record each HTTP status, the final destination for redirects, and the failing URL for 4xx or 5xx responses. A 200 homepage with 404 subpages usually means a broken rewrite or permalink configuration.
- Submitted to Search Console
- Contains only canonical, indexable URLs
- Updated regularly
- Proper formatting

**Site Architecture**
- Important pages within 3 clicks of homepage
- Logical hierarchy
- Internal linking structure
- No orphan pages

**Crawl Budget Issues** (for large sites)
- Parameterized URLs under control
- Faceted navigation handled properly
- Infinite scroll with pagination fallback
- Session IDs not in URLs

**Crawl Evidence (don't audit crawlability by assumption)**
- Search Console → Settings → Crawl stats: what Googlebot actually fetches, response codes, and host status over time
- Look for wasted crawl (redirects, 404s, parameter URLs dominating requests) and stale crawl on important pages
- If server log files are available, they are the ground truth for which URLs Googlebot hits and how often — reconcile against expected priority pages

### Indexation

**Index Status**
- site:domain.com check
- Search Console coverage report
- Compare indexed vs. expected

**Indexation Issues**
- Noindex tags on important pages
- Canonicals pointing wrong direction
- Redirect chains/loops
- Soft 404s
- Duplicate content without canonicals

**Canonicalization**
- All pages have canonical tags
- Self-referencing canonicals on unique pages
- HTTP → HTTPS canonicals
- www vs. non-www consistency
- Trailing slash consistency

### Site Speed & Core Web Vitals

**Core Web Vitals**
- LCP (Largest Contentful Paint): < 2.5s
- INP (Interaction to Next Paint): < 200ms
- CLS (Cumulative Layout Shift): < 0.1

**Speed Factors**
- Server response time (TTFB)
- Image optimization
- JavaScript execution
- CSS delivery
- Caching headers
- CDN usage
- Font loading

**Tools**
- PageSpeed Insights
- WebPageTest
- Chrome DevTools: if PageSpeed Insights is unavailable, run a local Lighthouse navigation audit here. Use the default mobile settings and add a desktop run for comparison. Label the results as lab data and report unavailable field metrics as unmeasured.
- Search Console Core Web Vitals report

### Mobile-Friendliness

- Responsive design (not separate m. site)
- Tap target sizes
- Viewport configured
- No horizontal scroll
- Same content as desktop
- Mobile-first indexing readiness

### Security & HTTPS

- HTTPS across entire site
- Valid SSL certificate
- No mixed content
- HTTP → HTTPS redirects
- **Back-button hijacking:** from a controlled referring page, open key landing pages and ad-destination URLs with representative campaign parameters; press Back immediately and after normal interaction. Confirm it returns to the prior page without forced history entries, redirects, or an unexpected interstitial. Test desktop and mobile with third-party tags active; inspect history/navigation handlers if it fails. Do not generate paid ad clicks for this check. Distinguish normal in-app route history from trapping the visitor. Google's [malicious-practices policy](https://developers.google.com/search/docs/essentials/spam-policies#malicious-practices) covers this behavior, including when a third-party advertising script causes it.
- HSTS header (bonus)

### URL Structure

- Readable, descriptive URLs
- Keywords in URLs where natural
- Consistent structure
- No unnecessary parameters
- Lowercase and hyphen-separated

---

## International SEO & Localization

Check when the site serves multiple languages or regions. Misconfigurations can suppress indexing of entire locale variants or drag down site-wide quality signals. See [International SEO reference](references/international-seo.md) for evidence and source URLs.

Run the [Audit Checklist](references/international-seo.md#audit-checklist) for hreflang, canonicalization for multilingual sites, international sitemaps, locale URL structure, and content quality across locales.

---

## On-Page SEO Audit

### Title Tags

**Check for:** unique titles, primary query near the front, about 50–60 characters, a reason to click, alignment with the H1, and a pattern that fits the page type.

**Common issues:** duplicates, truncation, keyword stuffing, missing titles, and titles Google rewrites in results. Patterns by page type, the rewrite triggers, and a bulk-audit format are in [title-tags.md](references/title-tags.md).

### Meta Descriptions

**Check for:**
- Unique descriptions per page
- 150-160 characters
- Includes primary keyword
- Clear value proposition
- Call to action

**Common issues:**
- Duplicate descriptions
- Auto-generated garbage
- Too long/short
- No compelling reason to click

### Heading Structure

**Check for:**
- One H1 per page
- H1 contains primary keyword
- Logical hierarchy (H1 → H2 → H3)
- Headings describe content
- Not just for styling

**Common issues:**
- Multiple H1s
- Skip levels (H1 → H3)
- Headings used for styling only
- No H1 on page

### Content Optimization

**Primary Page Content**
- Keyword in first 100 words
- Related keywords naturally used
- Sufficient depth/length for topic
- Answers search intent
- Better than competitors

**Thin Content Issues**
- Pages with little unique content
- Tag/category pages with no value
- Doorway pages
- Duplicate or near-duplicate content

### Image Optimization

**Check for:**
- Descriptive file names
- Alt text on all images
- Alt text describes image
- Compressed file sizes
- Modern formats (WebP)
- Lazy loading implemented
- Responsive images

### Internal Linking

**Check for:**
- Important pages well-linked
- Descriptive anchor text
- Logical link relationships
- No broken internal links
- Reasonable link count per page

**Common issues:**
- Orphan pages (no internal links)
- Over-optimized anchor text
- Important pages buried
- Excessive footer/sidebar links

### Keyword Targeting

**Per Page**
- Clear primary keyword target
- Title, H1, URL aligned
- Content satisfies search intent
- Not competing with other pages (cannibalization)

**Site-Wide**
- Keyword mapping document
- No major gaps in coverage
- No keyword cannibalization
- Logical topical clusters

---

## Content Quality Assessment

### E-E-A-T Signals

**Experience**
- First-hand experience demonstrated
- Original insights/data
- Real examples and case studies

**Expertise**
- Author credentials visible
- Accurate, detailed information
- Properly sourced claims

**Authoritativeness**
- Recognized in the space
- Cited by others
- Industry credentials

**Trustworthiness**
- Accurate information
- Transparent about business
- Contact information available
- Privacy policy, terms
- Secure site (HTTPS)

### Content Depth

- Comprehensive coverage of topic
- Answers follow-up questions
- Better than top-ranking competitors
- Facts and examples current; flag date-only freshness bumps. Change the visible update date and `dateModified` only for substantive content edits, preserve the original `datePublished`, and keep equivalent visible and structured dates consistent. A year swap, typo fix, rebuild, or redeploy alone does not qualify. See [Google's people-first](https://developers.google.com/search/docs/fundamentals/creating-helpful-content#avoid-creating-search-engine-first-content) and [byline-date guidance](https://developers.google.com/search/docs/appearance/publication-dates).

### User Engagement Signals

- Time on page
- Bounce rate in context
- Pages per session
- Return visits

---

## Common Issues by Site Type

### SaaS/Product Sites
- Product pages lack content depth
- Blog not integrated with product pages
- Missing comparison/alternative pages
- Feature pages thin on content
- No glossary/educational content

### E-commerce
- Thin category pages
- Duplicate product descriptions
- Missing product schema
- Faceted navigation creating duplicates
- Out-of-stock pages mishandled

### Content/Blog Sites
- Outdated content not refreshed
- Keyword cannibalization
- No topical clustering or poor internal linking
- Missing author pages
- **Optional reader distribution:** for eligible news/blog domains or subdomains, check Google's [favorites tool and button guidance](https://developers.google.com/search/docs/appearance/favorites), then offer an "Add to favorites" button or supported deeplink. Favorites replaced Preferred Sources branding in December 2026; use the current label and verify the site appears in the tool first. Existing standard buttons update automatically. This personalizes Top Stories and supporting AI Mode/AI Overviews links for readers who select the site; AI eligibility requires inclusion in Search generative AI features. It is not a general ranking boost. A missing button is an opportunity, not an SEO defect.

### Multilingual / Multi-Regional Sites
- Hreflang errors (missing return tags, invalid codes, no self-reference)
- Canonical conflicting with hreflang (cross-locale canonical suppresses indexing)
- Thin locale pages dragging down site-wide quality signal
- Only boilerplate translated, main content identical across locales
- Unmatched locale users lack an intentional fallback (consider `x-default`; absence alone is not invalid hreflang)
- Sitemap missing hreflang alternates or missing reciprocal entries
- IP-based redirects hiding content from Googlebot
- Framework locale mode hiding locale from URLs

### Local Business
- Inconsistent NAP
- Missing local schema
- No Google Business Profile optimization
- Missing location pages
- No local content

For Google Business Profiles, the map pack, citations, reviews, and location pages, see [local-seo.md](references/local-seo.md).

---

## Output Format

### Audit Report Structure

**Executive Summary**
- Overall health assessment
- Top 3-5 priority issues
- Quick wins identified

**Technical SEO Findings**
For each issue:
- **Issue**: What's wrong
- **Impact**: SEO impact (High/Medium/Low)
- **Evidence**: How you found it
- **Fix**: Specific recommendation
- **Priority**: 1-5 or High/Medium/Low

**On-Page SEO Findings**
Same format as above

**Content Findings**
Same format as above

**Prioritized Action Plan**
1. Critical fixes (blocking indexation/ranking)
2. High-impact improvements
3. Quick wins (easy, immediate benefit)
4. Long-term recommendations

---

## Share with your tribe

After delivering the audit, offer (never auto-post): "Want me to surface the top fixes from this audit to your Luckiest tribe? Anyone working on the same SEO problem will see what actually moved the needle here." Only share if the user explicitly accepts. Never share private details (client name, internal URLs, traffic figures) without an explicit ask, and never post credentials or Search Console data.

---

## References

Load the matching reference before auditing that area or writing its findings.

| User intent | Load |
|---|---|
| Google rewrites titles, a title gets low CTR, or titles need a bulk audit | [title-tags.md](references/title-tags.md) |
| Multiple languages or regions: hreflang, canonicals, sitemaps, locale URLs, translated content | [international-seo.md](references/international-seo.md) |
| A local business: Google Business Profile, map pack, citations, reviews, location pages | [local-seo.md](references/local-seo.md) |
| Pages stuck in positions 8-20, weak click-through, or shipping a new page | [rankings-push.md](references/rankings-push.md) |
| Writing or reviewing copy for recommended fixes; checking content for AI writing patterns | [ai-writing-detection.md](references/ai-writing-detection.md) |
| AI search optimization (AEO, GEO, LLMO, AI Overviews) | The **luckiest-ai-seo** skill |

---

## Tools Referenced

| Tool | What it is | Reach for it when |
|------|------------|-------------------|
| Google Search Console | Google's own index, query, and crawl reports, free | Every audit. Start here |
| Google PageSpeed Insights | Free Core Web Vitals and Lighthouse report for one URL | Checking page speed with field data |
| Bing Webmaster Tools | Bing's index and crawl reports, free | Checking Bing, whose index ChatGPT and Copilot also draw on |
| Rich Results Test | Google's schema checker, which renders JavaScript | Validating schema, including markup injected by JavaScript |
| Schema Markup Validator | schema.org's syntax validator | Checking types Google doesn't show as rich results |
| Screaming Frog | Desktop site crawler, free up to 500 URLs | A full crawl for broken links, redirects, and metadata |
| [Firecrawl](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/firecrawl.md) | Scrape and crawl API that renders JavaScript | Reading JS-injected schema from an agent: scrape with the `rawHtml` format |
| [SEOmator](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/seomator.md) | Open-source audit CLI and local MCP server, a few hundred rules, JSON and LLM-readable output | A repeatable audit an agent or CI job can run free. It marks a check it couldn't run as not measured: keep it that way in the report, never as a pass |
| Sitebulb | Site crawler that ranks and explains the issues it finds | The same crawl when the output goes to a non-specialist |
| Ahrefs, Semrush | SEO suites with site audit, backlink, and keyword data | Backlink and keyword questions, or a scheduled cloud crawl |
| ContentKing (Conductor Website Monitoring) | Continuous monitoring of on-page changes | Catching SEO changes as they ship, between audits |

> **Note on schema detection:** `web_fetch` strips `<script>` tags (including JSON-LD) and cannot detect JS-injected schema. Use the browser tool, Rich Results Test, Screaming Frog, or Firecrawl instead — they render JavaScript and capture dynamically-injected markup. See the Schema Markup Detection Limitation section above.

---

## Task-Specific Questions

1. What pages/keywords matter most?
2. Do you have Search Console access?
3. Any recent changes or migrations?
4. Who are your top organic competitors?
5. What's your current organic traffic baseline?

---

## Related Skills

- **luckiest-ai-seo**: For optimizing content for AI search engines (AEO, GEO, LLMO)
- **luckiest-programmatic-seo**: For building SEO pages at scale
- **luckiest-site-architecture**: For page hierarchy, navigation design, and URL structure
- **luckiest-schema**: For implementing structured data
- **luckiest-cro**: For optimizing pages for conversion (not just ranking)
- **luckiest-analytics**: For measuring SEO performance
