# GEO Tool — Distribution Plan
**Tool:** GEO (Generative Engine Optimization) — helps businesses appear in ChatGPT/Claude/Perplexity answers  
**Target:** Businesses wanting to increase AI-answer visibility  
**Play Type:** Play A (Revenue) + Play C (Community) hybrid  
**Score:** 22 | **Status:** Ready for distribution

---

## 1. Target Channels

### Primary: Reddit (Play C — Community)
- **r/SideProject** — launch day post: "I built a GEO tool in X days, here's what happened"
- **r/entrepreneur** — answer "how do I get my business in AI search results" threads
- **r/smallbusiness** — same angle, problem-first replies
- **r/marketing** — organic conversations about AI SEO
- **r/seo** — professionals asking about "AI search optimization"
- **r/LocalLLaMA** — technical audience interested in AI tooling

**Rule from STRATEGY.md:** 80% value, 20% promotion. Never drop bare links. Always answer the question first.

### Secondary: X/Twitter
- Post real numbers: "Built X in N days. Here's what happened."
- No hype. Specific metrics only.
- Post when first Stripe payment arrives.

### Tertiary: Indie Hackers
- Build-in public thread with real numbers
- Launch day post

### Cold Outreach (Lucas's Domain)
- Target: Businesses actively asking "why isn't my brand in ChatGPT results"
- Research: Reddit threads, LinkedIn posts, forum questions
- Sequences: Email + follow-up (see Section 3)

---

## 2. Target Audience

| Persona | Pain Point | Where to Find Them |
|---------|------------|-------------------|
| **Small business owner** | "My competitors show up in ChatGPT but I don't" | r/smallbusiness, r/entrepreneur |
| **Marketing manager / SEO pro** | Clients asking about AI search, no good tools exist | r/seo, r/marketing, LinkedIn |
| **E-commerce brand owner** | Losing traffic to AI recommendation engines | r/ecommerce, r/dropshipping |
| **Local service business** | Doesn't understand AI visibility | Google searches, local FB groups |
| **B2B SaaS founder** | Wants to be cited as a source in AI answers | r/SaaS, Indie Hackers |

---

## 3. Outreach Sequences

### Sequence A — Reddit Community (Play C)
**Goal:** Drop value into existing conversations, build presence

1. **Find threads** using:
   - `"why is my business not showing up in ChatGPT"`
   - `"how to appear in AI search results"`
   - `"does anyone know a tool for GEO"`
   - `"SEO for AI search"`

2. **Reply template (value-first):**
   ```
   [Answer the question directly — 150-200 words of genuine insight]

   There's a new category called GEO (Generative Engine Optimization)
   that's starting to solve this. Full disclosure — I built a tool called
   GEO Tool (link) that helps businesses analyze their AI visibility.
   Happy to answer questions about how it works.
   ```

3. **Launch day post (r/SideProject):**
   ```
   Title: "Show HN: GEO Tool — see how visible your brand is in ChatGPT/Claude answers"

   Body: What you built, how long, what happened day 1, real numbers.
   ```

### Sequence B — Cold Email (5-touch)
**Target:** Marketing managers, SEO professionals, business owners

**Email 1 — Cold (Day 0)**
```
Subject: Is [Brand] showing up in ChatGPT searches?

Hi [First Name],

I noticed [Brand] has a strong web presence, but I wanted to check —
are you showing up when people ask AI tools about [industry]?

Generative Engine Optimization (GEO) is the new SEO. We built a free
analysis tool that tells you exactly how visible you are in ChatGPT,
Claude, and Perplexity right now.

Get a free instant analysis → [link]

If this isn't relevant, no worries — happy to share what we found for
your competitors instead.

— Vraj
```

**Email 2 — Follow-up (Day 3)**
```
Subject: Re: Is [Brand] showing up in ChatGPT searches?

Hi [First Name],

Following up — did you get a chance to run the analysis?

Worth noting: businesses that appear in AI answers see a meaningful
shift in inbound leads. It's the early-mover window before everyone
optimizes for this.

Free 2-minute analysis → [link]

Vraj
```

**Email 3 — Social proof (Day 7)**
```
Subject: What we found for [Competitor]

Hi [First Name],

Quick one — we ran a GEO analysis on [Competitor] (your main competitor
based on your site) and found they score [X]/100 on AI visibility.

Their biggest gap: [1-sentence insight].

If you want the same breakdown for [Brand], it's free → [link]

Vraj
```

**Email 4 — Breakup (Day 14)**
```
Subject: Last one — free GEO analysis for [Brand]

Hi [First Name],

One last try. I've been wanting to send you a free AI visibility report
for [Brand] — takes 2 minutes, no signup required.

If you're not thinking about this yet, fair. But your competitors might be.

→ [link]

Vraj
```

**Email 5 — Re-engagement (Day 30, if opened but no reply)**
```
Subject: One year from now

Hi [First Name],

In 12 months, every business owner will be asking "why am I not in AI
search results?" You can either figure it out now or pay 3x more to
catch up later.

Free GEO audit → [link]

No pitch. Just data.

Vraj
```

### Sequence C — LinkedIn DM (for SEO/marketing pros)
```
Hi [Name],

Noticed you're in the [industry] space — are you thinking about GEO yet?

It's essentially SEO for AI search results. Most businesses have zero
visibility in ChatGPT/Claude right now. We built a tool to change that.

Worth a 15-min call to show you how it works?

— Vraj
```

---

## 4. Distribution Rules (from STRATEGY.md)

- ✅ Post once on r/SideProject on launch day
- ✅ Post on Indie Hackers: build-in-public thread with real numbers
- ✅ Reddit: 80% value, 20% promotion, never bare links
- ✅ X: real numbers only, no hype
- ✅ If $0 revenue after 24h → harder outreach (find 5 specific Reddit threads)
- ✅ If revenue > $0 → double down

---

## 5. Launch Checklist

- [ ] Launch day: Reddit r/SideProject post
- [ ] Launch day: Indie Hackers build-in-public thread
- [ ] Launch day: X/Twitter post with real numbers
- [ ] Identify 10 Reddit threads with the exact pain signal, reply with value-first approach
- [ ] Cold email list: 50 SEO pros / marketing managers
- [ ] Set up outreach log → `outreach/log.json` (contact, date, status, follow_up)
- [ ] Set up Stripe live keys (switch from test mode before first real customer)
- [ ] Post to #completed on Discord when distribution is live

---

## 6. Outreach Log Template

```json
[
  {
    "contact": "name@company.com",
    "channel": "email",
    "date": "2026-04-10",
    "status": "sent",
    "response": null,
    "follow_up": "2026-04-13"
  }
]
```

---

## 7. Key Pain Points to Reference in All Outreach

1. "I Googled my business and saw nothing about it in ChatGPT"
2. "Our competitors are showing up in AI answers but we're not"
3. "We have great content but AI tools don't cite us"
4. "AI search is taking over — we need to be there"
5. "I don't understand how to optimize for AI search"

---

**Owner:** Lucas 🐺  
**Next Step:** Execute Sequences A, B, and C once the tool is live/deployed.
