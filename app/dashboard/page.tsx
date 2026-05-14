"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useAuth } from "@/lib/auth-context";
import { QuickStats } from "@/components/dashboard/quick-stats";
import { ProgressOverview } from "@/components/dashboard/progress-overview";
import { DailyReview } from "@/components/dashboard/daily-review";
import { StreakCounter } from "@/components/dashboard/streak-counter";
import { AIVerbalProfile } from "@/components/dashboard/ai-verbal-profile";
import { editorialQuotes } from "@/lib/mock-data";
import { getCalibrationProfile } from "@/lib/vocab";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { user } = useAuth();
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  const quote = editorialQuotes[dayOfYear % editorialQuotes.length];
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const [showCalibration, setShowCalibration] = useState(false);

  useEffect(() => {
    setShowCalibration(!getCalibrationProfile());
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-8 md:py-12">
      {/* Masthead */}
      <header className="mb-10 animate-editorial-in">
        <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em] mb-3">{today}</p>
        <h1 className="font-serif text-3xl md:text-4xl font-light text-ink leading-tight">
          {getGreeting()}, {user?.name || "Reader"}.
        </h1>
        <p className="font-serif text-base italic text-ink-faint mt-2 max-w-lg leading-relaxed">
          {quote}
        </p>
        <div className="editorial-rule-heavy w-full mt-6" />
      </header>

      {/* Quick Stats — newspaper figures row */}
      <section className="mb-10">
        <QuickStats />
        <div className="editorial-rule mt-8" />
      </section>

      {/* Calibration prompt */}
      {showCalibration && (
        <section className="mb-10 animate-editorial-in" style={{ animationDelay: "0.15s" }}>
          <div className="py-5 px-6 border border-rule rounded-sm bg-paper-warm/50">
            <p className="font-serif text-base text-ink">
              Begin your verbal profile assessment
            </p>
            <p className="text-xs text-ink-faint mt-1 mb-3">
              A brief diagnostic to personalize your learning path. ~3 minutes.
            </p>
            <Link
              href="/dashboard/calibration"
              className="text-[11px] text-terra hover:text-ink uppercase tracking-[0.15em] font-medium transition-colors"
            >
              Start assessment →
            </Link>
          </div>
          <div className="editorial-rule mt-8" />
        </section>
      )}

      {/* Main content — two-column editorial layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-10">
        {/* Left column — wider, primary content */}
        <div className="md:col-span-7 space-y-10">
          <ProgressOverview />
          <div className="editorial-rule" />
          <DailyReview />
        </div>

        {/* Right column — sidebar-style, secondary content */}
        <div className="md:col-span-5 md:border-l md:border-rule md:pl-10 space-y-10">
          <StreakCounter />
          <div className="editorial-rule" />
          <AIVerbalProfile />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 pt-6 border-t border-rule text-center">
        <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em]">
          GRE Verbal · A Linguistic Workspace · est. 2025
        </p>
      </footer>
    </div>
  );
}
