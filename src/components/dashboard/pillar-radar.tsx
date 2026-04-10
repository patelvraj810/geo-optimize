"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { AnalysisResults } from "@/types";

interface PillarRadarProps {
  results: AnalysisResults;
  height?: number;
}

export function PillarRadar({ results, height = 280 }: PillarRadarProps) {
  const data = [
    {
      pillar: "Visibility",
      score: results.visibility.score,
      fullMark: 100,
    },
    {
      pillar: "Readability",
      score: results.content.readability,
      fullMark: 100,
    },
    {
      pillar: "Structure",
      score: results.content.structuredData ? 85 : 20,
      fullMark: 100,
    },
    {
      pillar: "E-E-A-T",
      score: results.content.authorAttribution ? 75 : 25,
      fullMark: 100,
    },
    {
      pillar: "Freshness",
      score: results.content.freshness,
      fullMark: 100,
    },
    {
      pillar: "Citations",
      score: results.citations.score,
      fullMark: 100,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
        <PolarGrid stroke="hsl(var(--border))" />
        <PolarAngleAxis
          dataKey="pillar"
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 100]}
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
          axisLine={false}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="hsl(var(--primary))"
          fill="hsl(var(--primary))"
          fillOpacity={0.15}
          strokeWidth={2}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
            color: "hsl(var(--foreground))",
            fontSize: "12px",
          }}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(value: any) => [`${value}/100`, "Score"]}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}