"use client";

import { getDashboardData } from "@/lib/mock-data";
import { AnimatedNumber } from "@/components/ui/animated-number";

const trendSymbol = { up: "↑", down: "↓", steady: "—" };

export function QuickStats() {
  const { quickStats } = getDashboardData();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-5 animate-editorial-in">
      {quickStats.map((stat, i) => (
        <div key={i} className="space-y-1">
          <p className="text-[10px] text-ink-faint uppercase tracking-[0.12em]">
            {stat.label}
          </p>
          <p className="font-serif text-2xl font-light text-ink tabular-nums">
            <AnimatedNumber target={stat.value} />
            {stat.suffix && (
              <span className="text-base text-ink-light ml-0.5">{stat.suffix}</span>
            )}
          </p>
          <p className="text-[11px] text-ink-faint">
            {trendSymbol[stat.trend]} {stat.trendValue}
          </p>
        </div>
      ))}
    </div>
  );
}
