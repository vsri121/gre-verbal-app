"use client";

import { useEffect, useState } from "react";
import { getDashboardData } from "@/lib/mock-data";
import { AnimatedNumber } from "@/components/ui/animated-number";

function ScoreArc({ value, max, size = 120, strokeWidth = 5 }: {
  value: number; max: number; size?: number; strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / max) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={radius} fill="none"
          stroke="var(--rule-light)" strokeWidth={strokeWidth} />
        <circle cx={size/2} cy={size/2} r={radius} fill="none"
          stroke="var(--ink)" strokeWidth={strokeWidth} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="animate-progress-draw"
          style={{ "--circumference": circumference, "--offset": offset } as React.CSSProperties}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-3xl font-light text-ink">
          <AnimatedNumber target={value} duration={1500} />
        </span>
        <span className="text-[10px] text-ink-faint uppercase tracking-wider mt-0.5">of {max}</span>
      </div>
    </div>
  );
}

function BreakdownBar({ label, value }: { label: string; value: number }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 200);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-ink-light">{label}</span>
        <span className="text-sm font-medium text-ink tabular-nums">{value}%</span>
      </div>
      <div className="h-[3px] bg-rule-light rounded-full overflow-hidden">
        <div
          className="h-full bg-ink rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export function ProgressOverview() {
  const { progress } = getDashboardData();

  return (
    <section className="animate-editorial-in" style={{ animationDelay: "0.1s" }}>
      <div className="flex items-baseline gap-3 mb-5">
        <h2 className="font-serif text-xl font-medium text-ink">Progress</h2>
        <span className="text-[10px] text-ink-faint uppercase tracking-wider">Verbal Reasoning</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
        <div className="flex flex-col items-center">
          <ScoreArc value={progress.overallScore} max={170} />
          <p className="text-xs text-ink-light mt-3">
            <span className="font-medium text-terra">{progress.percentile}th</span> percentile
          </p>
        </div>

        <div className="flex-1 w-full space-y-4 pt-1">
          <BreakdownBar label="Sentence Equivalence" value={progress.sentenceEquivalence} />
          <BreakdownBar label="Text Completion" value={progress.textCompletion} />
          <BreakdownBar label="Reading Comprehension" value={progress.readingComprehension} />
        </div>
      </div>
    </section>
  );
}
