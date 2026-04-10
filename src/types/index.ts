// ─── GEO Optimize Types ───────────────────────────────────────────

export type Plan = "free" | "pro" | "enterprise";
export type AnalysisStatus = "pending" | "running" | "complete" | "failed";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  plan: Plan;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Analysis {
  id: string;
  user_id: string;
  url: string;
  brand_name: string;
  queries: string[];
  results: AnalysisResults;
  geo_score: number;
  status: AnalysisStatus;
  created_at: string;
  updated_at: string;
}

export interface AnalysisResults {
  visibility: VisibilityResult;
  content: ContentResult;
  citations: CitationResult;
  recommendations: Recommendation[];
}

export interface VisibilityResult {
  score: number;        // 0–100
  queryAppearances: QueryAppearance[];
  avgPosition: number;
}

export interface QueryAppearance {
  query: string;
  appears: boolean;
  position: number | null;
  source: string | null;
}

export interface ContentResult {
  score: number;
  readability: number;
  structuredData: boolean;
  authorAttribution: boolean;
  freshness: number;
}

export interface CitationResult {
  score: number;
  totalCitations: number;
  authoritativeSources: number;
  selfCitations: number;
}

export interface Recommendation {
  category: "visibility" | "content" | "citations" | "structure";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  impact: string;
}

// ─── API Request/Response Types ────────────────────────────────

export interface AnalyzeRequest {
  url: string;
  brand_name: string;
  queries: string[];
}

export interface AnalyzeResponse {
  analysis_id: string;
  status: AnalysisStatus;
  geo_score: number;
  results: AnalysisResults;
}

export interface CheckoutRequest {
  price_id: string;
}

export interface CheckoutResponse {
  url: string;
}

export interface StripeWebhookEvent {
  type: string;
  data: {
    object: Record<string, unknown>;
  };
}

// ─── Plan Limits ──────────────────────────────────────────────

export const PLAN_LIMITS: Record<Plan, { analyses_per_month: number; queries_per_analysis: number }> = {
  free: { analyses_per_month: 3, queries_per_analysis: 5 },
  pro: { analyses_per_month: 50, queries_per_analysis: 25 },
  enterprise: { analyses_per_month: Infinity, queries_per_analysis: 100 },
};