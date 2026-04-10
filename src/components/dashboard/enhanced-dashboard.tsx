"use client";

import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Zap, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { Analysis, Plan } from "@/types";
import { PLAN_LIMITS } from "@/types";
import { useState } from "react";

interface EnhancedDashboardProps {
  analyses: Analysis[];
  monthlyUsage: number;
  plan: Plan;
}

function ScoreRing({ score }: { score: number }) {
  const color =
    score >= 70 ? "text-green-600" : score >= 40 ? "text-yellow-600" : "text-red-600";
  const bg =
    score >= 70 ? "bg-green-50 dark:bg-green-950" : score >= 40 ? "bg-yellow-50 dark:bg-yellow-950" : "bg-red-50 dark:bg-red-950";

  return (
    <div className={`flex items-center justify-center h-16 w-16 rounded-full ${bg}`}>
      <span className={`text-lg font-bold ${color}`}>{score}</span>
    </div>
  );
}

function TrendIndicator({ value, previous }: { value: number; previous: number }) {
  const change = value - previous;
  const percentageChange = previous > 0 ? Math.round((change / previous) * 100) : 100;
  
  if (change === 0) return null;
  
  return (
    <div className={`flex items-center gap-1 text-xs ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
      {change > 0 ? (
        <TrendingUp className="h-3 w-3" />
      ) : (
        <TrendingDown className="h-3 w-3" />
      )}
      <span>{Math.abs(percentageChange)}%</span>
    </div>
  );
}

function InsightCard({ title, value, description, icon: Icon }: {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <CardDescription>{title}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}

export function EnhancedDashboard({ analyses, monthlyUsage, plan }: EnhancedDashboardProps) {
  const limits = PLAN_LIMITS[plan];
  const [timeRange, setTimeRange] = useState<"month" | "quarter" | "year">("month");
  
  // Calculate statistics
  const avgScore =
    analyses.length > 0
      ? Math.round(analyses.reduce((sum, a) => sum + a.geo_score, 0) / analyses.length)
      : 0;

  // Calculate trends (simple comparison between first and last analysis)
  const hasMultipleAnalyses = analyses.length >= 2;
  // const scoreTrend = hasMultipleAnalyses 
  //   ? analyses[analyses.length - 1].geo_score - analyses[0].geo_score
  //   : 0;
  
  // Categorize analyses by score
  const highScoreAnalyses = analyses.filter(a => a.geo_score >= 70);
  const mediumScoreAnalyses = analyses.filter(a => a.geo_score >= 40 && a.geo_score < 70);
  const lowScoreAnalyses = analyses.filter(a => a.geo_score < 40);

  // Calculate query statistics
  // const totalQueries = analyses.reduce((sum, a) => sum + a.queries.length, 0);
  // const avgQueriesPerAnalysis = analyses.length > 0 ? Math.round(totalQueries / analyses.length) : 0;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Your generative engine optimization overview
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/analyze">
            <Button>
              <Search className="h-4 w-4 mr-2" />
              New Analysis
            </Button>
          </Link>
          <Button variant="outline" onClick={() => setTimeRange(timeRange === "month" ? "quarter" : "month")}>
            {timeRange === "month" ? "Quarter" : "Month"}
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Analyses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyses.length}</div>
            {hasMultipleAnalyses && (
              <TrendIndicator value={analyses.length} previous={analyses.length - 1} />
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg GEO Score</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgScore}/100</div>
            {hasMultipleAnalyses && (
              <TrendIndicator value={avgScore} previous={analyses[0].geo_score} />
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Monthly Usage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {monthlyUsage}/{limits.analyses_per_month === Infinity ? "∞" : limits.analyses_per_month}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Plan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold capitalize">{plan}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InsightCard
          title="High Performing"
          value={highScoreAnalyses.length}
          description="Analyses with scores ≥ 70"
          icon={CheckCircle2}
        />
        <InsightCard
          title="Needs Improvement"
          value={mediumScoreAnalyses.length}
          description="Analyses with scores 40-69"
          icon={AlertTriangle}
        />
        <InsightCard
          title="Critical Attention"
          value={lowScoreAnalyses.length}
          description="Analyses with scores < 40"
          icon={AlertTriangle}
        />
      </div>

      {/* Score Distribution */}
      {analyses.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Score Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 bg-green-500 rounded-sm" />
                  <span className="text-sm">High (70-100)</span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-2 bg-green-200 rounded-full w-full">
                    <div
                      className="h-2 bg-green-500 rounded-full"
                      style={{ width: `${(highScoreAnalyses.length / analyses.length) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium">{Math.round((highScoreAnalyses.length / analyses.length) * 100)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 bg-yellow-500 rounded-sm" />
                  <span className="text-sm">Medium (40-69)</span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-2 bg-yellow-200 rounded-full w-full">
                    <div
                      className="h-2 bg-yellow-500 rounded-full"
                      style={{ width: `${(mediumScoreAnalyses.length / analyses.length) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium">{Math.round((mediumScoreAnalyses.length / analyses.length) * 100)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 bg-red-500 rounded-sm" />
                  <span className="text-sm">Low (0-39)</span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-2 bg-red-200 rounded-full w-full">
                    <div
                      className="h-2 bg-red-500 rounded-full"
                      style={{ width: `${(lowScoreAnalyses.length / analyses.length) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium">{Math.round((lowScoreAnalyses.length / analyses.length) * 100)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Analyses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recent Analyses</h2>
          {analyses.length > 0 && (
            <Link href="/dashboard/reports">
              <Button variant="ghost" size="sm">
                View All Reports
              </Button>
            </Link>
          )}
        </div>
        {analyses.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No analyses yet</h3>
              <p className="text-muted-foreground mb-4">
                Run your first GEO analysis to see how your brand appears in AI search results.
              </p>
              <Link href="/dashboard/analyze">
                <Button>Start Your First Analysis</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analyses.slice(0, 6).map((analysis) => (
              <Card key={analysis.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{analysis.brand_name}</CardTitle>
                    <ScoreRing score={analysis.geo_score} />
                  </div>
                  <CardDescription className="truncate">{analysis.url}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant={analysis.status === "complete" ? "default" : "secondary"}>
                      {analysis.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {analysis.queries.length} queries
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(analysis.created_at).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}