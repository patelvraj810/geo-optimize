// ─── GEO Scoring Engine ───────────────────────────────────────
// Simulates generative engine optimization analysis.
// In production, this would call LLM APIs (OpenAI, Gemini, Perplexity)
// to check actual AI search result visibility.

import type {
  AnalyzeRequest,
  AnalysisResults,
  VisibilityResult,
  ContentResult,
  CitationResult,
  Recommendation,
  QueryAppearance,
} from "@/types";

/**
 * Run a GEO analysis for a given URL + queries.
 * Returns a structured results object with scores and recommendations.
 */
export async function runGeoAnalysis(
  request: AnalyzeRequest
): Promise<AnalysisResults> {
  const { url, brand_name, queries } = request;

  // 1. Visibility analysis — check AI search appearance
  const visibility = await analyzeVisibility(url, brand_name, queries);

  // 2. Content analysis — readability, structure, freshness
  const content = await analyzeContent(url);

  // 3. Citation analysis — backlinks, authoritative sources
  const citations = await analyzeCitations(url, brand_name);

  // 4. Generate recommendations
  const recommendations = generateRecommendations(visibility, content, citations);

  return { visibility, content, citations, recommendations };
}

// ─── Visibility ───────────────────────────────────────────────

async function analyzeVisibility(
  url: string,
  brandName: string,
  queries: string[]
): Promise<VisibilityResult> {
  // TODO: In production, query Perplexity/Gemini/OpenAI APIs
  // to check if brand appears in AI-generated answers.
  //
  // For now, simulate results based on URL heuristics.
  const domain = extractDomain(url);
  const hasWww = url.includes("www");
  const hasHttps = url.startsWith("https://");
  const urlLength = url.length;

  const queryAppearances: QueryAppearance[] = queries.map((query, i) => {
    // Simulate: shorter queries + better URLs = more visibility
    const appearanceChance =
      (hasHttps ? 0.3 : 0.1) +
      (hasWww ? 0.15 : 0) +
      Math.min(urlLength / 500, 0.3) -
      i * 0.05;

    const appears = Math.random() < appearanceChance;
    return {
      query,
      appears,
      position: appears ? Math.floor(Math.random() * 5) + 1 : null,
      source: appears ? domain : null,
    };
  });

  const appearingCount = queryAppearances.filter((q) => q.appears).length;
  const score = Math.round((appearingCount / queries.length) * 100);
  const positions = queryAppearances
    .filter((q) => q.position !== null)
    .map((q) => q.position!);
  const avgPosition =
    positions.length > 0
      ? Math.round((positions.reduce((a, b) => a + b, 0) / positions.length) * 10) / 10
      : 0;

  return { score, queryAppearances, avgPosition };
}

// ─── Content ──────────────────────────────────────────────────

async function analyzeContent(url: string): Promise<ContentResult> {
  // TODO: In production, fetch the page, parse HTML, run readability
  // scoring, check for structured data (JSON-LD), author markup, etc.
  const domain = extractDomain(url);
  const isKnownPlatform =
    ["medium.com", "wordpress", "substack", "github.io"].some((p) =>
      domain.includes(p)
    );

  const readability = 50 + Math.floor(Math.random() * 40);
  const structuredData = !isKnownPlatform && Math.random() > 0.5;
  const authorAttribution = Math.random() > 0.4;
  const freshness = 30 + Math.floor(Math.random() * 60);

  const subScores = [readability, freshness];
  if (structuredData) subScores.push(80);
  if (authorAttribution) subScores.push(70);

  const score = Math.round(
    subScores.reduce((a, b) => a + b, 0) / subScores.length
  );

  return { score, readability, structuredData, authorAttribution, freshness };
}

// ─── Citations ───────────────────────────────────────────────

async function analyzeCitations(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _url: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _brandName: string
): Promise<CitationResult> {
  // TODO: In production, use link data APIs (Ahrefs, Moz) or
  // search for brand mentions across the web.
  const totalCitations = Math.floor(Math.random() * 50);
  const authoritativeSources = Math.floor(totalCitations * 0.3);
  const selfCitations = Math.floor(totalCitations * 0.1);

  const rawScore =
    totalCitations * 2 + authoritativeSources * 5 - selfCitations * 3;
  const score = Math.min(100, Math.max(0, rawScore));

  return { score, totalCitations, authoritativeSources, selfCitations };
}

// ─── Recommendations ──────────────────────────────────────────

function generateRecommendations(
  visibility: VisibilityResult,
  content: ContentResult,
  citations: CitationResult
): Recommendation[] {
  const recs: Recommendation[] = [];

  // Visibility recommendations
  if (visibility.score < 50) {
    recs.push({
      category: "visibility",
      priority: "high",
      title: "Improve AI Search Visibility",
      description:
        "Your brand rarely appears in AI-generated answers. Focus on creating content that directly answers common queries in your niche.",
      impact: "+20-40 visibility score",
    });
  }

  const nonAppearing = visibility.queryAppearances.filter((q) => !q.appears);
  if (nonAppearing.length > 0) {
    recs.push({
      category: "visibility",
      priority: "high",
      title: "Target Missing Queries",
      description: `Create dedicated content for: ${nonAppearing
        .slice(0, 3)
        .map((q) => `"${q.query}"`)
        .join(", ")}. These queries don't surface your brand.`,
      impact: `+${nonAppearing.length} query appearances`,
    });
  }

  // Content recommendations
  if (!content.structuredData) {
    recs.push({
      category: "structure",
      priority: "high",
      title: "Add Structured Data (JSON-LD)",
      description:
        "AI engines rely on structured data to understand content. Add Schema.org markup for your organization, articles, and FAQ sections.",
      impact: "+15-25 content score",
    });
  }

  if (content.readability < 60) {
    recs.push({
      category: "content",
      priority: "medium",
      title: "Improve Content Readability",
      description:
        "Use shorter sentences, clearer headings, and bullet points. AI models prefer well-structured, scannable content.",
      impact: "+10-20 readability score",
    });
  }

  if (!content.authorAttribution) {
    recs.push({
      category: "content",
      priority: "medium",
      title: "Add Author Attribution",
      description:
        "Include author bios and bylines. AI engines increasingly weight content with clear authorship and expertise signals (E-E-A-T).",
      impact: "+10-15 content score",
    });
  }

  if (content.freshness < 50) {
    recs.push({
      category: "content",
      priority: "medium",
      title: "Update Content Regularly",
      description:
        "Fresh content is prioritized by AI engines. Update key pages at least quarterly and publish new content monthly.",
      impact: "+10-20 freshness score",
    });
  }

  // Citation recommendations
  if (citations.totalCitations < 10) {
    recs.push({
      category: "citations",
      priority: "high",
      title: "Build External Citations",
      description:
        "Get mentioned on authoritative sites in your industry. AI engines learn about brands from citations across the web.",
      impact: "+15-30 citation score",
    });
  }

  if (citations.authoritativeSources < 3) {
    recs.push({
      category: "citations",
      priority: "medium",
      title: "Seek Authoritative Backlinks",
      description:
        "Focus on quality over quantity. A single mention from a top-tier publication can significantly boost your GEO score.",
      impact: "+10-20 citation score",
    });
  }

  if (citations.selfCitations > citations.totalCitations * 0.3) {
    recs.push({
      category: "citations",
      priority: "low",
      title: "Reduce Self-Citation Ratio",
      description:
        "Too many self-referencing links reduce credibility. Focus on earning external citations instead.",
      impact: "+5-10 citation score",
    });
  }

  return recs;
}

// ─── Helpers ──────────────────────────────────────────────────

function extractDomain(url: string): string {
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    return parsed.hostname;
  } catch {
    return url.split("/")[0] || url;
  }
}

/**
 * Calculate overall GEO score as weighted average.
 * Visibility: 40%, Content: 35%, Citations: 25%
 */
export function calculateGeoScore(results: AnalysisResults): number {
  const raw =
    results.visibility.score * 0.4 +
    results.content.score * 0.35 +
    results.citations.score * 0.25;
  return Math.round(raw);
}