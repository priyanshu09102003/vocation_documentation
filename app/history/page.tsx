"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Trash2, Clock, MapPin, ChevronRight, History } from "lucide-react";
import { RoadmapFlow } from "@/components/custom/roadmap_flow";
import { listRoadmaps, deleteRoadmap, type SavedRoadmap } from "@/constants/roadmap-store";

export default function HistoryPage() {
  const [roadmaps, setRoadmaps] = useState<SavedRoadmap[]>([]);
  const [active, setActive] = useState<SavedRoadmap | null>(null);

  useEffect(() => {
    const refresh = () => setRoadmaps(listRoadmaps());
    refresh();
    window.addEventListener("spectrum:roadmaps", refresh);
    return () => window.removeEventListener("spectrum:roadmaps", refresh);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      {/* ── Header ── */}
      <header className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div
            className="grid h-8 w-8 place-items-center rounded-xl"
            style={{
              background: "linear-gradient(135deg, oklch(0.65 0.20 260), oklch(0.60 0.24 300))",
              boxShadow: "0 0 16px oklch(0.65 0.20 260 / 0.35)",
            }}
          >
            <History className="h-4 w-4 text-white" />
          </div>
          <Badge
            variant="outline"
            className="border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan"
          >
            {roadmaps.length} saved
          </Badge>
        </div>

        <h1 className="font-display text-4xl md:text-5xl leading-tight">
          Your{" "}
          <span
            className="relative inline-block"
            style={{
              background: "linear-gradient(135deg, oklch(0.85 0.14 215), oklch(0.75 0.20 260), oklch(0.65 0.24 300))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Roadmaps
            <span
              aria-hidden
              className="pointer-events-none absolute -right-4 -top-2"
              style={{
                width: 36, height: 36,
                background: "radial-gradient(circle, oklch(0.85 0.14 215 / 0.50) 0%, transparent 70%)",
                filter: "blur(5px)",
              }}
            />
          </span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Your career paths, all in one place. Pick up where you left off.
        </p>
      </header>

      {roadmaps.length === 0 ? (
        /* ── Empty state ── */
        <div
          className="relative rounded-[20px] overflow-hidden"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background: `
                radial-gradient(300px 200px at 20% 20%, oklch(0.65 0.20 260 / 0.10), transparent 65%),
                radial-gradient(250px 180px at 80% 80%, oklch(0.60 0.24 300 / 0.08), transparent 60%)
              `,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 right-0 h-px z-0"
            style={{
              background: "linear-gradient(90deg, transparent, oklch(0.85 0.14 215 / 0.40) 35%, oklch(1 0 0 / 0.20) 50%, transparent 80%)",
            }}
          />
          <div
            className="relative z-10 flex flex-col items-center justify-center gap-4 py-20 text-center"
            style={{
              background: "oklch(0.10 0.018 250 / 0.45)",
              backdropFilter: "blur(24px) saturate(1.4)",
              WebkitBackdropFilter: "blur(24px) saturate(1.4)",
              border: "1px solid oklch(1 0 0 / 0.09)",
              borderRadius: 20,
            }}
          >
            <div
              className="grid h-14 w-14 place-items-center rounded-2xl"
              style={{
                background: "oklch(0.85 0.14 215 / 0.10)",
                border: "1px solid oklch(0.85 0.14 215 / 0.20)",
                boxShadow: "0 0 24px oklch(0.85 0.14 215 / 0.12)",
              }}
            >
              <MapPin className="h-6 w-6" style={{ color: "oklch(0.85 0.14 215)" }} />
            </div>
            <div>
              <p className="text-base font-medium text-foreground">No roadmaps yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Generate your first one and it'll show up here.
              </p>
            </div>
            <Link
              href="/generate"
              className="mt-2 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, oklch(0.60 0.22 250), oklch(0.55 0.26 290) 50%, oklch(0.65 0.22 320))",
                boxShadow: "0 4px 18px oklch(0.60 0.22 250 / 0.30)",
              }}
            >
              <Sparkles className="h-4 w-4" />
              Generate a roadmap
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">

          {/* ── Grid of cards ── */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {roadmaps.map((r, idx) => (
              <RoadmapCard
                key={r.id}
                roadmap={r}
                isActive={active?.id === r.id}
                index={idx}
                onSelect={() => setActive(active?.id === r.id ? null : r)}
                onDelete={() => {
                  deleteRoadmap(r.id);
                  if (active?.id === r.id) setActive(null);
                }}
              />
            ))}
          </div>

          {/* ── Active roadmap flow ── */}
          {active && (
            <div className="relative rounded-[20px] overflow-hidden">
              {/* teal-leaning flare for result */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                  background: `
                    radial-gradient(400px 250px at 50% -10%, oklch(0.70 0.18 200 / 0.11), transparent 65%),
                    radial-gradient(280px 200px at 95% 100%, oklch(0.55 0.22 270 / 0.09), transparent 60%)
                  `,
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 right-0 h-px z-0"
                style={{
                  background: "linear-gradient(90deg, transparent, oklch(0.70 0.18 200 / 0.50) 40%, oklch(1 0 0 / 0.18) 50%, transparent 80%)",
                }}
              />

              <div
                className="relative z-10 overflow-hidden"
                style={{
                  background: "oklch(0.08 0.016 240 / 0.60)",
                  backdropFilter: "blur(20px) saturate(1.3)",
                  WebkitBackdropFilter: "blur(20px) saturate(1.3)",
                  border: "1px solid oklch(0.70 0.18 200 / 0.18)",
                  borderRadius: 20,
                  boxShadow: "0 1px 0 oklch(1 0 0 / 0.05) inset, 0 32px 80px -20px oklch(0 0 0 / 0.55)",
                }}
              >
                {/* Flow header */}
                <div
                  className="flex items-start justify-between gap-4 p-5"
                  style={{ borderBottom: "1px solid oklch(1 0 0 / 0.07)" }}
                >
                  <div>
                    <h2
                      className="font-display text-2xl"
                      style={{
                        background: "linear-gradient(135deg, oklch(0.92 0.08 210), oklch(0.85 0.14 215))",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      {active.topic}
                    </h2>
                    {active.description && (
                      <p className="mt-1 text-sm text-muted-foreground">{active.description}</p>
                    )}
                  </div>
                  {active.estimatedDuration && (
                    <Badge
                      variant="outline"
                      className="shrink-0 mt-1"
                      style={{
                        borderColor: "oklch(0.70 0.18 200 / 0.35)",
                        background: "oklch(0.70 0.18 200 / 0.10)",
                        color: "oklch(0.80 0.12 210)",
                      }}
                    >
                      <Clock className="mr-1.5 h-3 w-3" />
                      {active.estimatedDuration}
                    </Badge>
                  )}
                </div>

                <div
                  className="h-[640px]"
                  style={{ background: "oklch(0.05 0.012 250 / 0.40)" }}
                >
                  <RoadmapFlow nodes={active.nodes} edges={active.edges} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Individual roadmap card ── */
function RoadmapCard({
  roadmap,
  isActive,
  index,
  onSelect,
  onDelete,
}: {
  roadmap: SavedRoadmap;
  isActive: boolean;
  index: number;
  onSelect: () => void;
  onDelete: () => void;
}) {
  // cycle through subtle accent colors per card
  const accents = [
    { flare: "oklch(0.65 0.20 260 / 0.12)", border: "oklch(0.65 0.20 260 / 0.18)", glow: "oklch(0.65 0.20 260 / 0.30)", text: "oklch(0.75 0.16 250)" },
    { flare: "oklch(0.60 0.24 300 / 0.11)", border: "oklch(0.60 0.24 300 / 0.18)", glow: "oklch(0.60 0.24 300 / 0.28)", text: "oklch(0.72 0.18 290)" },
    { flare: "oklch(0.70 0.18 200 / 0.11)", border: "oklch(0.70 0.18 200 / 0.18)", glow: "oklch(0.70 0.18 200 / 0.28)", text: "oklch(0.78 0.14 210)" },
  ];
  const accent = accents[index % accents.length];

  return (
    <div
      className="group relative rounded-[16px] overflow-hidden cursor-pointer transition-all duration-200"
      style={{
        background: isActive
          ? "oklch(0.12 0.022 250 / 0.70)"
          : "oklch(0.10 0.018 250 / 0.50)",
        backdropFilter: "blur(20px) saturate(1.3)",
        WebkitBackdropFilter: "blur(20px) saturate(1.3)",
        border: `1px solid ${isActive ? accent.border : "oklch(1 0 0 / 0.08)"}`,
        borderRadius: 16,
        boxShadow: isActive
          ? `0 0 0 1px ${accent.border}, 0 8px 32px -8px oklch(0 0 0 / 0.40)`
          : "0 4px 20px -8px oklch(0 0 0 / 0.35)",
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          (e.currentTarget as HTMLDivElement).style.border = `1px solid ${accent.border}`;
          (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 1px ${accent.border}, 0 8px 28px -8px oklch(0 0 0 / 0.40)`;
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          (e.currentTarget as HTMLDivElement).style.border = "1px solid oklch(1 0 0 / 0.08)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px -8px oklch(0 0 0 / 0.35)";
        }
      }}
      onClick={onSelect}
    >
      {/* per-card flare */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 rounded-[16px]"
        style={{
          background: `radial-gradient(180px 120px at 85% 0%, ${accent.flare}, transparent 65%)`,
        }}
      />
      {/* gloss line */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 right-0 h-px z-0"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent.glow} 50%, transparent)`,
        }}
      />

      <div className="relative z-10 p-4">
        {/* top row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <Badge
            variant="outline"
            className="text-[10px]"
            style={{
              borderColor: `${accent.text.replace(")", " / 0.30)")}`,
              background: `${accent.text.replace(")", " / 0.08)")}`,
              color: accent.text,
            }}
          >
            <Sparkles className="mr-1 h-2.5 w-2.5" />
            Roadmap
          </Badge>

          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: "oklch(0.65 0.02 240)" }}
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            aria-label="Delete"
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>

        {/* title */}
        <h3 className="font-display text-base leading-snug mb-1" style={{ color: "oklch(0.95 0.005 240)" }}>
          {roadmap.topic}
        </h3>

        {/* description */}
        {roadmap.description && (
          <p className="line-clamp-2 text-xs text-muted-foreground leading-relaxed mb-3">
            {roadmap.description}
          </p>
        )}

        {/* footer */}
        <div className="flex items-center justify-between gap-2 mt-auto pt-2"
          style={{ borderTop: "1px solid oklch(1 0 0 / 0.06)" }}
        >
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
            {new Date(roadmap.created_at).toLocaleDateString("en-US", {
              month: "short", day: "numeric", year: "numeric",
            })}
          </span>
          <div
            className="flex items-center gap-1 text-[11px] transition-colors"
            style={{ color: isActive ? accent.text : "oklch(0.55 0.015 240)" }}
          >
            {isActive ? "Hide" : "View"}
            <ChevronRight
              className="h-3 w-3 transition-transform"
              style={{ transform: isActive ? "rotate(90deg)" : "rotate(0deg)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}