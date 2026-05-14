"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const navSections = [
  {
    heading: null,
    items: [
      { label: "Overview", href: "/dashboard" },
    ],
  },
  {
    heading: "Study",
    items: [
      { label: "Calibration", href: "/dashboard/calibration" },
      { label: "Vocabulary", href: "/dashboard/vocabulary" },
      { label: "Practice", href: "/dashboard/practice" },
      { label: "Reading", href: "/dashboard/reading" },
    ],
  },
  {
    heading: "Insights",
    items: [
      { label: "Analytics", href: "/dashboard/analytics" },
      { label: "Settings", href: "/dashboard/settings" },
    ],
  },
];

interface AppSidebarProps {
  onNavigate?: () => void;
}

export function AppSidebar({ onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col h-full">
      {/* Masthead */}
      <div className="px-6 pt-7 pb-5">
        <div className="editorial-rule-heavy w-8 mb-3" />
        <h1 className="font-serif text-lg font-medium text-ink tracking-tight leading-tight">
          GRE Verbal
        </h1>
        <p className="text-[11px] text-ink-faint mt-0.5 font-light italic">
          Linguistic Workspace
        </p>
      </div>

      <div className="editorial-rule mx-6" />

      {/* Navigation */}
      <ScrollArea className="flex-1 py-5">
        <nav className="px-4 space-y-5">
          {navSections.map((section, si) => (
            <div key={si}>
              {section.heading && (
                <p className="px-2 mb-2 text-[10px] font-medium uppercase tracking-[0.15em] text-ink-faint">
                  {section.heading}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center px-2 py-2 text-sm transition-colors rounded-sm",
                        isActive
                          ? "text-ink font-medium bg-paper-warm"
                          : "text-ink-light hover:text-ink hover:bg-paper-warm/50"
                      )}
                    >
                      {isActive && (
                        <span className="w-1 h-4 bg-terra rounded-full mr-3 shrink-0" />
                      )}
                      <span className={cn(!isActive && "ml-[16px]")}>
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="editorial-rule mx-6" />

      {/* User section */}
      <div className="px-6 py-4">
        <p className="text-sm font-medium text-ink truncate">{user?.name || "Reader"}</p>
        <p className="text-[11px] text-ink-faint truncate mt-0.5">{user?.email || ""}</p>
        <button
          className="mt-3 text-[11px] text-ink-faint hover:text-destructive transition-colors uppercase tracking-widest"
          onClick={() => {
            logout();
            window.location.href = "/login";
          }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
