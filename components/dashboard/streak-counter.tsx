"use client";

import { getDashboardData } from "@/lib/mock-data";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { cn } from "@/lib/utils";

const dayLabels = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function StreakCounter() {
  const { streak } = getDashboardData();

  return (
    <section className="animate-editorial-in" style={{ animationDelay: "0.15s" }}>
      <div className="flex items-baseline gap-3 mb-5">
        <h2 className="font-serif text-xl font-medium text-ink">Streak</h2>
        <span className="text-[10px] text-ink-faint uppercase tracking-wider">Consistency</span>
      </div>

      <div className="flex items-baseline gap-2 mb-6">
        <span className="font-serif text-5xl font-light text-ink tabular-nums">
          <AnimatedNumber target={streak.currentStreak} />
        </span>
        <span className="text-sm text-ink-faint">consecutive days</span>
      </div>

      {/* Weekly rhythm */}
      <div className="flex items-end gap-3 mb-6">
        {streak.lastSevenDays.map((studied, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              className={cn(
                "w-7 h-7 rounded-sm flex items-center justify-center text-[11px] transition-all",
                studied
                  ? "bg-ink text-paper font-medium"
                  : "bg-rule-light text-ink-faint"
              )}
            >
              {studied ? "·" : ""}
            </div>
            <span className="text-[9px] text-ink-faint uppercase tracking-wider">{dayLabels[i]}</span>
          </div>
        ))}
      </div>

      {/* Figures */}
      <div className="flex gap-8 text-sm">
        <div>
          <p className="font-serif text-lg font-medium text-ink">{streak.bestStreak}</p>
          <p className="text-[10px] text-ink-faint uppercase tracking-wider">Best</p>
        </div>
        <div className="w-px bg-rule" />
        <div>
          <p className="font-serif text-lg font-medium text-ink">{streak.totalDaysStudied}</p>
          <p className="text-[10px] text-ink-faint uppercase tracking-wider">Total Days</p>
        </div>
      </div>
    </section>
  );
}
