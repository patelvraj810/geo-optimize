# GEO Tool — Distribution Plan
**Play:** A (Revenue Play)
**Tool:** GEO Tool — Generative Engine Optimization
**Target:** Businesses wanting to increase AI-answer visibility
**Status:** Draft for approval before execution

---

## Product Summary

GEO Tool analyzes and scores a brand's visibility in AI-generated search results (ChatGPT, Gemini, Perplexity). It generates a GEO score across three dimensions:

- **Visibility (40%)** — Does the brand appear in AI answers?
- **Content Quality (35%)** — Readability, structured data, author attribution, freshness
- **Citations (25%)** — Backlinks, authoritative sources, citation ratio

**Pricing:** Free tier (3 analyses/mo), Pro $29/mo (50 analyses/mo), Enterprise unlimited.

**Live at:** https://geo-tool.vercel.app

---

## Target Audience

Primary:
- **Small business owners** (local service businesses, e-commerce) who know SEO basics and are asking "why am I not in ChatGPT?"
- **Marketing managers** at companies with 10-200 employees who own organic search and are now being asked about AI search
- **Solo founders / indie hackers** building an audience — they care about where they appear and are early adopters

Secondary:
- **SEO consultants** looking for a GEO diagnostic tool to add to their offering
- **Enterprise marketing teams** worried about brand visibility in AI answers

Pain points to lead with:
- "I check Google rankings but never know if I'm showing up in ChatGPT"
- "AI search is taking traffic but I can't track it"
- "I optimized for Google but AI is reading my site differently"

---

## Channel Strategy

### Channel 1: Reddit (Primary)

**Subreddits to target:**

| Subreddit | Thread Type | Goal |
|-----------|-----------|------|
| r/SEO | "How do I rank in AI search?" / "ChatGPT mentions competitors but not me" | Value-first reply, tool at end |
| r/smallbusiness | "How do I get my business found on AI search?" | Value-first reply, tool at end |
| r/marketing | "Is AI search going to replace Google SEO?" | Value-first reply, tool at end |
| r/indiehackers | Build-in-public launch post | Full launch story |
| r/SideProject | Launch day post: "I built X in N days" | Build-in-public launch |

**Reddit Rules (from Play A):**
- 80% value, 20% promotion — answer the question first, mention tool at the end
- Never drop bare links
- Never post the same reply to multiple subreddits
- Always disclose if it's Vraj's product

**Search queries to find threads:**
- `site:reddit.com how to appear in ChatGPT`
- `site:reddit.com "not showing up" AI search`
- `site:reddit.com how does GEO work`
- `site:reddit.com "does a tool exist" geo tool`
- `site:reddit.com ChatGPT mentions competitors but not me`
- `site:reddit.com "AI search" small business`

**Reply template (for threads asking how GEO works or how to get found in AI):**
```
A few things that determine whether your brand appears in AI answers:

1. Citation signals — AI tools favor sources with strong backlink profiles and cited references. Check if you're linked from authority sites in your niche.

2. Structured content — AI reads clean HTML, FAQ schema, and structured data differently than humans. If your content isn't marked up, you're invisible to AI crawlers.

3. Freshness + author signals — ChatGPT's training cutoff means recent content with clear author attribution (bio pages, "written by") performs better.

4. Query framing — AI search queries are conversational. Long-tail questions ("where can I find a good dentist in Toronto") are answered differently than keyword-stuffed queries.

If you want a diagnostic: GEO Tool (geotool.app) lets you run a free analysis that scores your brand on all three dimensions and gives you a prioritized fix list. Full transparency — it's something I helped build. Happy to answer any questions about the process.
```

**r/indiehackers Build-in-Public post (Day 1 launch):**
```
Launch story: I built a GEO tool in 5 days and here's what I learned

I've been watching AI search grow for months — ChatGPT, Perplexity, Gemini are becoming the first touchpoint for buyer research. But unlike Google SEO, there's no real feedback loop: you can't check "am I showing up in AI answers?"

So I built GEO Tool to solve that.

It scores your brand across three dimensions:
- Visibility: are you actually cited in AI answers?
- Content Quality: is your site structured for AI readability?
- Citations: do you have the backlink signals AI tools weight?

A few things I learned building this:
1. Most small business websites have zero schema markup — biggest quick win
2. Most SEOs don't know what GEO even is yet — this is the 2015 SEO moment
3. The GEO score doesn't correlate 1:1 with Google DA — authority signals are different

Pricing is $29/mo for Pro (50 analyses/mo) with a free tier so anyone can check their score.

Would love feedback from anyone running both SEO + GEO already.
```

**r/SideProject post (same day):**
```
I built a GEO tool in 5 days — analyzes your brand's visibility in AI search (ChatGPT, Perplexity, Gemini)

Problem: You can track Google rankings but you have no idea if you're showing up in AI-generated answers. I wanted to see where I stood, so I built the tool I needed.

What it does:
- Enter your brand URL + target queries
- Get a GEO score (0-100) across visibility, content quality, and citations
- Receive a prioritized fix list

Built with Next.js + Supabase + Stripe. Launched on Vercel.

Would love any early feedback.
```

---

### Channel 2: Indie Hackers Build-in-Public Thread

Post in the IH Build-in-Public forum. Format:
- Real numbers: builds completed, time taken, pricing decision
- Honest failures: what didn't work, what took longer than expected
- Traction: if any early signups, share the number (even if 0 — be honest)

**Post structure:**
```
[Product] GEO Tool — See if your brand appears in AI search results
[Launch date] April 2026
[Website] https://geo-tool.vercel.app

I've been tracking how AI search is taking over organic discovery. ChatGPT, Perplexity, Gemini are becoming the first place people research products. But there's no equivalent of a "Google ranking check" for AI.

Built GEO Tool to fill that gap. It scores your brand across:
- Visibility in AI answers (40%)
- Content quality signals AI reads (35%)
- Citation + backlink authority (25%)

Stack: Next.js 14 + Supabase + Stripe + Vercel

Launch pricing: $29/mo Pro, free tier available

Day 1 numbers: [X signups] [X analyses run]

What I'd love feedback on: is the $29 price point right for solo founders, or should it be lower?
```

---

### Channel 3: Direct Email Outreach

**Target list:** Marketing managers and SEO leads at small/medium businesses (10-100 employees) who likely have no GEO strategy yet.

**Research approach:**
- Use Apollo.io (via skill) to find marketing managers at companies with active SEO programs
- Look for companies with strong Google SEO presence but likely no AI search strategy
- Target: companies already doing SEO, not yet doing GEO

**Email sequence (3-touch):**

*Touch 1 — Initial:*
```
Subject: Is your brand showing up in ChatGPT searches?

Hi [Name],

Quick question — do you know whether your brand appears in AI-generated answers when people research products like yours?

Most businesses we've talked to have no idea. They track Google rankings but can't answer: "am I in ChatGPT's answer for my top queries?"

We built GEO Tool to solve that. It runs a diagnostic on your brand and tells you:
- Whether you're cited in AI answers (for your target queries)
- What's dragging your score down (content quality, missing schema, weak citations)
- The top 3 fixes to improve

It's free to check your score. No credit card required.

[Worth 2 minutes of your time] → [Link]

Happy to share the methodology if you're into the weeds.
```

*Touch 2 — 4 days later, no reply:*
```
Subject: Following up — GEO question

Hi [Name],

Last week I asked whether you'd checked if your brand shows up in AI search. Genuinely curious — is this on your radar yet?

We're seeing a pattern: businesses with strong Google SEO have almost no visibility in AI search yet. The algorithms weight things differently.

If you have 5 minutes, I'd love to know what your gut says: do you think AI search is going to affect your business in the next 12 months?
```

*Touch 3 — 6 days later, no reply:*
```
Subject: One last thing on AI search visibility

Hi [Name],

Fair if GEO isn't a priority right now — totally get it. Last email from me on this.

If you ever want to check your score, the free tier is always available. No upsell.

Best of luck with [current initiatives].
```

**Target list size for cold outreach:** 50 contacts per batch. Track opens/replies in log.

---

### Channel 4: X/Twitter (Optional — organic only)

Per Play A rules: "Post real numbers: 'Built X in 4 days. Here's what happened.' No hype. Specific metrics only."

**Tweet templates:**

*Launch day:*
```
Built GEO Tool in 5 days. It's a diagnostic for AI search visibility — does your brand show up in ChatGPT, Perplexity, Gemini answers?

Why I built it: Google SEO has a feedback loop. AI search doesn't. You can't check where you stand.

Free tier available. Link in bio.
```

*Week 2 (if traction):*
```
GEO Tool update: [X] free analyses run, [X] paying customers. Top fix users need: schema markup. Most sites have none.
```

*Week 4:*
```
4 weeks of GEO Tool. [X] signups. The most surprising finding: high Google DA brands often score poorly on GEO. Different signals.
```

---

## Execution Sequence

| Day | Action | Channel |
|-----|--------|---------|
| Launch day | Post build-in-public to r/indiehackers + r/SideProject | Reddit |
| Launch day | Post to r/marketing, r/smallbusiness, r/SEO with value-first replies | Reddit |
| Day 2-3 | Monitor Reddit replies, respond to comments | Reddit |
| Day 3 | Start Apollo outreach — first batch of 50 contacts | Email |
| Day 7 | Touch 2 for email non-responders | Email |
| Day 10 | Touch 3 for email non-responders | Email |
| Day 14 | Report on outreach results | #completed |

---

## Tracking

Log all outreach in:
```
~/.openclaw/workspace/geo-tool/distribution/outreach-log.json
```

Format per contact:
```json
{
  "channel": "reddit|email|ih",
  "target": "r/SEO | contact@email.com | IH thread",
  "date": "2026-04-09",
  "status": "sent|replied|interested|converted",
  "notes": ""
}
```

---

## Key Messages

| Audience | Lead message |
|----------|-------------|
| Small business owner | "You can track Google but not ChatGPT. GEO Tool fixes that." |
| Marketing manager | "AI search is taking over discovery. Do you know where you stand?" |
| SEO professional | "Your Google rankings are strong but your GEO score is 0. Here's why." |
| Indie founder | "Built this in 5 days. Check your AI search visibility free." |

---

## What's Needed Before Launch Outreach

- [ ] Confirm live URL (geotool.app or equivalent)
- [ ] Confirm free tier is working (3 analyses, no credit card)
- [ ] Confirm Stripe live mode is not active yet (test keys in use)
- [ ] Confirm pricing page is live at /pricing
- [ ] Set up outreach log directory

---

_Last Updated: 2026-04-09_
