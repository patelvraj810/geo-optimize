"use client";

import { useEffect, useState } from "react";

interface ScoreGaugeProps {
  score: number;
  size?: number;
  label?: string;
  showGrade?: boolean;
  animate?: boolean;
}

export function ScoreGauge({ score, size = 180, label, showGrade = true, animate = true }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(animate ? 0 : score);

  useEffect(() => {
    if (!animate) return;
    const duration = 1200;
    const start = performance.now();
    const from = 0;
    const to = score;

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(from + (to - from) * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [score, animate]);

  const strokeWidth = size * 0.08;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  // Color based on score
  const getColor = (s: number) => {
    if (s >= 70) return { stroke: "#22c55e", bg: "#f0fdf4", text: "#16a34a", label: "Good" };
    if (s >= 40) return { stroke: "#eab308", bg: "#fefce8", text: "#ca8a04", label: "Needs Work" };
    return { stroke: "#ef4444", bg: "#fef2f2", text: "#dc2626", label: "Critical" };
  };

  const colorSet = getColor(animatedScore);
  const grade = animatedScore >= 80 ? "A" : animatedScore >= 60 ? "B" : animatedScore >= 40 ? "C" : animatedScore >= 20 ? "D" : "F";

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-muted/30"
          />
          {/* Score arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colorSet.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-100"
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold" style={{ color: colorSet.text }}>
            {animatedScore}
          </span>
          {showGrade && (
            <span className="text-sm font-medium text-muted-foreground">
              Grade {grade}
            </span>
          )}
        </div>
      </div>
      {label && (
        <div className="text-center">
          <p className="text-sm font-medium">{label}</p>
          <span
            className="inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-1"
            style={{ backgroundColor: colorSet.bg, color: colorSet.text }}
          >
            {colorSet.label}
          </span>
        </div>
      )}
    </div>
  );
}