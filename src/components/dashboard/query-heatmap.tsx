"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { QueryAppearance } from "@/types";

interface QueryHeatmapProps {
  queryAppearances: QueryAppearance[];
}

export function QueryHeatmap({ queryAppearances }: QueryHeatmapProps) {
  const data = queryAppearances.map((qa, i) => ({
    name: qa.query.length > 30 ? qa.query.slice(0, 28) + "…" : qa.query,
    fullName: qa.query,
    appears: qa.appears,
    position: qa.position ?? 0,
    // Invert position for chart: appearing at position 1 = high bar
    score: qa.appears ? Math.max(0, 100 - (qa.position ?? 10) * 15) : 0,
    index: i,
  }));

  const getBarColor = (score: number, appears: boolean) => {
    if (!appears) return "#ef4444";
    if (score >= 70) return "#22c55e";
    if (score >= 40) return "#eab308";
    return "#f97316";
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-green-500 inline-block" /> Found (top positions)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-yellow-500 inline-block" /> Found (lower positions)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-red-500 inline-block" /> Not found
        </span>
      </div>
      <ResponsiveContainer width="100%" height={Math.max(180, data.length * 36)}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ left: 10, right: 20, top: 5, bottom: 5 }}
        >
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={160}
            tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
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
            formatter={(...args: any[]) => {
              const props = args[2];
              const p = props?.payload;
              if (!p) return ["N/A", "N/A"];
              return [
                p.appears ? `Position #${p.position}` : "Not found in AI answers",
                p.fullName,
              ];
            }}
          />
          <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={20}>
            {data.map((entry, index) => (
              <Cell key={index} fill={getBarColor(entry.score, entry.appears)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Detail Table */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="text-left px-3 py-2 font-medium">Query</th>
              <th className="text-center px-3 py-2 font-medium w-24">Status</th>
              <th className="text-center px-3 py-2 font-medium w-20">Position</th>
            </tr>
          </thead>
          <tbody>
            {queryAppearances.map((qa, i) => (
              <tr key={i} className="border-t last:border-0">
                <td className="px-3 py-2 max-w-[300px] truncate" title={qa.query}>
                  &ldquo;{qa.query}&rdquo;
                </td>
                <td className="px-3 py-2 text-center">
                  <span
                    className={`inline-block w-2 h-2 rounded-full mr-1.5 ${
                      qa.appears ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  <span className={qa.appears ? "text-green-600" : "text-red-500"}>
                    {qa.appears ? "Found" : "Missing"}
                  </span>
                </td>
                <td className="px-3 py-2 text-center font-mono">
                  {qa.position ? `#${qa.position}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}