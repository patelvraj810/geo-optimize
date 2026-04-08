"use client";

import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Zap } from "lucide-react";
import type { Analysis, Plan } from "@/types";
import { PLAN_LIMITS } from "@/types";

interface DashboardContentProps {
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

export function DashboardContent({ analyses, monthlyUsage, plan }: DashboardContentProps) {
  const limits = PLAN_LIMITS[plan];
  const avgScore =
    analyses.length > 0
      ? Math.round(analyses.reduce((sum, a) => sum + a.geo_score, 0) / analyses.length)
      : 0;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Your generative engine optimization overview
          </p>
        </div>
        <Link href="/dashboard/analyze">
          <Button>
            <Search className="h-4 w-4 mr-2" />
            New Analysis
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Analyses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyses.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg GEO Score</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgScore}/100</div>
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

      {/* Recent Analyses */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Analyses</h2>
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
            {analyses.map((analysis) => (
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