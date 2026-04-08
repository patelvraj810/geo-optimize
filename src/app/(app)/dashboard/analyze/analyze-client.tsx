"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Plus, X, Search } from "lucide-react";
import type { AnalysisResults, Plan } from "@/types";
import { PLAN_LIMITS } from "@/types";
import { ResultsDisplay } from "@/components/dashboard/results-display";

interface AnalyzeClientProps {
  plan: Plan;
}

export function AnalyzeClient({ plan }: AnalyzeClientProps) {
  const [url, setUrl] = useState("");
  const [brandName, setBrandName] = useState("");
  const [queries, setQueries] = useState<string[]>([""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{
    analysis_id: string;
    geo_score: number;
    results: AnalysisResults;
  } | null>(null);

  const limits = PLAN_LIMITS[plan];

  const addQuery = () => {
    if (queries.length < limits.queries_per_analysis) {
      setQueries([...queries, ""]);
    }
  };

  const removeQuery = (index: number) => {
    setQueries(queries.filter((_, i) => i !== index));
  };

  const updateQuery = (index: number, value: string) => {
    const updated = [...queries];
    updated[index] = value;
    setQueries(updated);
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          brand_name: brandName,
          queries: queries.filter((q) => q.trim()),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const isValid =
    url.trim() && brandName.trim() && queries.some((q) => q.trim());

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">New Analysis</h1>
        <p className="text-muted-foreground mt-1">
          Check how your brand appears in AI-generated search results
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Target Information</CardTitle>
              <CardDescription>
                Enter the URL and brand you want to analyze
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="url">Website URL</Label>
                <Input
                  id="url"
                  type="url"
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brandName">Brand Name</Label>
                <Input
                  id="brandName"
                  type="text"
                  placeholder="Acme Corp"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Test Queries</CardTitle>
                <Badge variant="secondary">
                  {queries.length}/{limits.queries_per_analysis === Infinity ? "∞" : limits.queries_per_analysis}
                </Badge>
              </div>
              <CardDescription>
                AI search queries to test your brand visibility
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {queries.map((query, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    placeholder={`Query ${index + 1} (e.g. "best CRM software")`}
                    value={query}
                    onChange={(e) => updateQuery(index, e.target.value)}
                  />
                  {queries.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeQuery(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              {queries.length < limits.queries_per_analysis && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addQuery}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Query
                </Button>
              )}
            </CardContent>
          </Card>

          <Button
            onClick={handleAnalyze}
            disabled={!isValid || loading}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="h-4 w-4 mr-2" />
                Run GEO Analysis
              </>
            )}
          </Button>

          {error && (
            <div className="bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 text-sm p-3 rounded-lg">
              {error}
            </div>
          )}
        </div>

        {/* Results */}
        <div>
          {results ? (
            <ResultsDisplay
              geoScore={results.geo_score}
              results={results.results}
            />
          ) : (
            <Card className="h-full flex items-center justify-center min-h-[400px]">
              <div className="text-center text-muted-foreground">
                <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Results will appear here after analysis</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}