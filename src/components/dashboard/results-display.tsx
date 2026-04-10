"use client";

import type { AnalysisResults } from "@/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, FileText, Link2, AlertTriangle, TrendingUp, CheckCircle2 } from "lucide-react";

interface ResultsDisplayProps {
  geoScore: number;
  results: AnalysisResults;
}

function ScoreBar({ label, score, icon: Icon }: { label: string; score: number; icon: React.ElementType }) {
  const color =
    score >= 70 ? "bg-green-500" : score >= 40 ? "bg-yellow-500" : "bg-red-500";
  const textColor =
    score >= 70 ? "text-green-600" : score >= 40 ? "text-yellow-600" : "text-red-600";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">{label}</span>
        </div>
        <span className={`text-sm font-bold ${textColor}`}>{score}/100</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
      <div className="text-xs text-muted-foreground text-right">
        {score >= 70 ? "Excellent" : score >= 40 ? "Good" : "Needs Improvement"}
      </div>
    </div>
  );
}

const priorityConfig = {
  high: { variant: "destructive" as const, label: "High" },
  medium: { variant: "default" as const, label: "Medium" },
  low: { variant: "secondary" as const, label: "Low" },
};

const categoryIcons = {
  visibility: Eye,
  content: FileText,
  citations: Link2,
  structure: AlertTriangle,
};

export function ResultsDisplay({ geoScore, results }: ResultsDisplayProps) {
  const overallColor =
    geoScore >= 70
      ? "text-green-600 bg-green-50 dark:bg-green-950"
      : geoScore >= 40
        ? "text-yellow-600 bg-yellow-50 dark:bg-yellow-950"
        : "text-red-600 bg-red-50 dark:bg-red-950";

  // Calculate overall assessment
  const getAssessment = () => {
    if (geoScore >= 90) return "Exceptional - Industry leading AI visibility";
    if (geoScore >= 80) return "Excellent - Strong AI search presence";
    if (geoScore >= 70) return "Good - Solid AI visibility foundation";
    if (geoScore >= 60) return "Fair - Some AI visibility gaps";
    if (geoScore >= 50) return "Average - Significant improvement needed";
    if (geoScore >= 40) return "Below Average - Major visibility issues";
    if (geoScore >= 30) return "Poor - Minimal AI search presence";
    return "Critical - Virtually invisible to AI search";
  };

  // Calculate high-priority recommendations
  const highPriorityRecs = results.recommendations.filter(r => r.priority === "high");

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Overall GEO Score</p>
              <h2 className="text-4xl font-bold">{geoScore}/100</h2>
              <p className="text-sm text-muted-foreground mt-2">{getAssessment()}</p>
            </div>
            <div className={`h-20 w-20 rounded-full flex items-center justify-center ${overallColor}`}>
              <span className="text-2xl font-bold">{geoScore}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Scores */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Category Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ScoreBar label="Visibility" score={results.visibility.score} icon={Eye} />
          <ScoreBar label="Content Quality" score={results.content.score} icon={FileText} />
          <ScoreBar label="Citations" score={results.citations.score} icon={Link2} />
        </CardContent>
      </Card>

      {/* Key Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Key Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b last:border-0">
            <span className="text-sm text-muted-foreground">Query Appearance Rate</span>
            <span className="text-sm font-medium">
              {results.visibility.queryAppearances.filter(q => q.appears).length}/{results.visibility.queryAppearances.length} 
              ({Math.round((results.visibility.queryAppearances.filter(q => q.appears).length / results.visibility.queryAppearances.length) * 100)}%)
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b last:border-0">
            <span className="text-sm text-muted-foreground">Average Position</span>
            <span className="text-sm font-medium">
              #{results.visibility.avgPosition || "N/A"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b last:border-0">
            <span className="text-sm text-muted-foreground">Content Readability</span>
            <span className="text-sm font-medium">
              {results.content.readability}/100
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b last:border-0">
            <span className="text-sm text-muted-foreground">Total Citations</span>
            <span className="text-sm font-medium">
              {results.citations.totalCitations}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Query Results */}
      {results.visibility.queryAppearances.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Query Appearances</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {results.visibility.queryAppearances.map((qa, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <span className="text-sm">&ldquo;{qa.query}&rdquo;</span>
                  <div className="flex items-center gap-2">
                    {qa.appears ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-green-600">
                          Position #{qa.position}
                        </span>
                      </>
                    ) : (
                      <span className="text-sm text-muted-foreground">Not found</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {results.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recommendations</CardTitle>
            <CardDescription>
              {highPriorityRecs.length} high priority, {results.recommendations.length - highPriorityRecs.length} total
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {results.recommendations.map((rec, i) => {
              const Icon = categoryIcons[rec.category];
              const config = priorityConfig[rec.priority];
              return (
                <div key={i} className="border rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <h4 className="font-medium text-sm">{rec.title}</h4>
                    </div>
                    <Badge variant={config.variant}>{config.label}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                  <div className="flex items-center gap-1 text-xs text-primary">
                    <TrendingUp className="h-3 w-3" />
                    {rec.impact}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
}