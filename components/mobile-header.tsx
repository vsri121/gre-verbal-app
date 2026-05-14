"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { AppSidebar } from "@/components/app-sidebar";

export function MobileHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between h-12 px-5 border-b border-rule-light bg-paper/95 backdrop-blur-sm md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="flex items-center justify-center w-8 h-8 text-ink-light hover:text-ink transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <line x1="3" y1="7" x2="21" y2="7" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="17" x2="15" y2="17" />
          </svg>
          <span className="sr-only">Menu</span>
        </SheetTrigger>
        <SheetContent side="left" className="w-[260px] p-0 bg-sidebar border-r border-rule-light">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <AppSidebar onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <span className="font-serif text-sm font-medium text-ink tracking-tight">
        GRE Verbal
      </span>

      <div className="w-8" /> {/* Spacer for centering */}
    </header>
  );
}
