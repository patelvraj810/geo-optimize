"use client";

import { useState } from "react";
import { Button } from "/components/ui/button";
import { Input } from "/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "/components/ui/tabs";
import { createClient } from "/lib/supabase/client";

export default function DashboardPage() {
  const [prompt, setPrompt] = useState("");
  const [results, setResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  const handleOptimize = async () => {
    setIsLoading(true);
    try {
      // This will be replaced with actual API call
      const mockResults = {
        originalPrompt: prompt,
        optimizedPrompt: `Optimized: ${prompt}`,
        performanceScore: 85,
        suggestions: [
          "Add more specific context",
          "Include examples for better results",
          "Consider temperature adjustment"
        ]
      };
      setResults(mockResults);
    } catch (error) {
      console.error("Optimization failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">GEO Tool Dashboard</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Prompt Optimization</CardTitle>
              <CardDescription>Enter your AI prompt for optimization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <textarea
                  className="w-full p-4 border rounded-lg min-h-[200px]"
                  placeholder="Enter your AI prompt here..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <Button
                  onClick={handleOptimize}
                  disabled={isLoading || !prompt.trim()}
                  className="w-full"
                >
                  {isLoading ? "Optimizing..." : "Optimize Prompt"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {results && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Optimization Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold">Performance Score</h3>
                    <div className="text-2xl font-bold text-green-600">
                      {results.performanceScore}/100
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold">Optimized Prompt</h3>
                    <div className="bg-gray-100 p-3 rounded mt-2">
                      {results.optimizedPrompt}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold">Suggestions</h3>
                    <ul className="list-disc pl-5 mt-2">
                      {results.suggestions.map((suggestion: string, index: number) => (
                        <li key={index}>{suggestion}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                Save Template
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Load Template
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Export Results
              </Button>
              <Button variant="outline" className="w-full justify-start">
                View History
              </Button>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Usage Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Optimizations</span>
                  <span className="font-semibold">42</span>
                </div>
                <div className="flex justify-between">
                  <span>Templates</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg. Improvement</span>
                  <span className="font-semibold text-green-600">+28%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}