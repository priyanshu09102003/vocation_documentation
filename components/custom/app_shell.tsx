"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { BookOpen, Sparkles, History, Menu, X, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { SpectrumWordmark } from "./brand";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/docs", label: "Documentation", icon: BookOpen },
  { to: "/generate", label: "Generate Roadmap", icon: Sparkles },
  { to: "/history", label: "Saved Roadmaps", icon: History },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <div className="flex h-screen overflow-hidden">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 transform border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl transition-transform overflow-y-auto md:static md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        <div className="flex h-full flex-col gap-2 p-4">
          <Link href="/docs" className="px-2 py-3"><SpectrumWordmark /></Link>
          <nav className="mt-2 flex flex-col gap-1">
            {NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.to || (item.to === "/docs" && pathname.startsWith("/docs"));
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-gradient-brand text-primary-foreground shadow-[0_0_24px_-6px_var(--brand-blue)]"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* ── Footer ── */}
          <div className="mt-auto pt-4 border-t border-sidebar-border">
            <Link
              href="https://spectrum-ai-liart.vercel.app/"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Main Menu
            </Link>
          </div>
        </div>
      </aside>

      {open && (
        <button aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-background/70 backdrop-blur-sm md:hidden" />
      )}

      <div className="flex min-w-0 flex-1 flex-col min-h-0">
        <header className="flex h-14 items-center justify-between gap-3 border-b border-border/60 px-4 md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <SpectrumWordmark />
          <div className="w-9" />
        </header>
        <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}