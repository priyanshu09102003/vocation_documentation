"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import type { GeneratedRoadmap } from "@/constants/roadmap-types";
import { listRoadmaps, saveRoadmap, type SavedRoadmap } from "@/constants/roadmap-store";
import { RoadmapFlow } from "@/components/custom/roadmap_flow";
import { Sparkles, Loader2, Wand2, History as HistoryIcon, Clock, ExternalLink } from "lucide-react";

const EXAMPLES = [
  "I want to start a home bakery and sell cakes online",
  "Become a mobile-first React Native developer in 6 months",
  "Learn organic farming for a 1-acre plot in South India",
  "Start a small drone-mapping business for real estate",
];

export default function GeneratePage() {
  const [desc, setDesc] = useState("");
  const [roadmap, setRoadmap] = useState<GeneratedRoadmap | null>(null);
  const [recent, setRecent] = useState<SavedRoadmap[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const refresh = () => setRecent(listRoadmaps().slice(0, 5));
    refresh();
    window.addEventListener("spectrum:roadmaps", refresh);
    return () => window.removeEventListener("spectrum:roadmaps", refresh);
  }, []);

  const generate = async () => {
    if (isPending || desc.trim().length < 8) return;
    setIsPending(true);
    setError(null);
    try {
      const res = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: desc }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Generation failed");
      setRoadmap(data.roadmap);
      saveRoadmap({
        topic: data.roadmap.topic,
        summary: data.roadmap.summary,
        description: desc,
        estimatedDuration: data.roadmap.estimatedDuration,
        nodes: data.roadmap.nodes,
        edges: data.roadmap.edges,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* ── Header ── */}
      <header className="mb-10 max-w-2xl">
        <Badge
          variant="outline"
          className="border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan mb-4"
        >
          <Sparkles className="mr-1.5 h-3 w-3" /> AI Roadmap Generator
        </Badge>

        <h1 className="font-display text-4xl md:text-5xl leading-tight">
          Anything not in our docs?{" "}
          <br />
          <span
            className="relative inline-block"
            style={{
              background: "linear-gradient(135deg, oklch(0.85 0.14 215), oklch(0.75 0.20 260), oklch(0.65 0.24 300))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Spectrum builds it.
            {/* inline sparkle flare */}
            <span
              aria-hidden
              className="pointer-events-none absolute -right-5 -top-3"
              style={{
                width: 40, height: 40,
                background: "radial-gradient(circle, oklch(0.85 0.14 215 / 0.55) 0%, transparent 70%)",
                filter: "blur(6px)",
              }}
            />
          </span>
        </h1>

        <p className="mt-4 text-muted-foreground leading-relaxed">
          Describe the vocational skill you want to learn. We'll generate a visual roadmap with live
          learning links inside every step. Saved to this browser only.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* ── Main column ── */}
        <div className="space-y-5">

          {/* Input card — glossy glass */}
          <div className="relative rounded-[20px] overflow-hidden">
            {/* flare layers */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 rounded-[20px]"
              style={{
                background: `
                  radial-gradient(320px 200px at 10% -15%, oklch(0.65 0.20 260 / 0.13), transparent 65%),
                  radial-gradient(220px 180px at 90% 110%, oklch(0.60 0.24 300 / 0.10), transparent 60%)
                `,
              }}
            />
            {/* top-edge gloss */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-0 left-0 right-0 h-px z-0"
              style={{
                background: "linear-gradient(90deg, transparent, oklch(0.85 0.14 215 / 0.5) 30%, oklch(1 0 0 / 0.25) 50%, oklch(0.60 0.24 300 / 0.4) 70%, transparent)",
              }}
            />

            <div
              className="relative z-10 p-5"
              style={{
                background: "oklch(0.10 0.018 250 / 0.50)",
                backdropFilter: "blur(24px) saturate(1.4)",
                WebkitBackdropFilter: "blur(24px) saturate(1.4)",
                border: "1px solid oklch(1 0 0 / 0.09)",
                borderRadius: 20,
                boxShadow: "0 1px 0 oklch(1 0 0 / 0.06) inset, 0 28px 60px -20px oklch(0 0 0 / 0.55)",
              }}
            >
              <Textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="e.g. I want to learn 3D printing to make and sell desk accessories on Etsy…"
                rows={4}
                className="resize-none text-base"
                style={{
                  background: "oklch(1 0 0 / 0.05)",
                  border: "1px solid oklch(1 0 0 / 0.09)",
                  borderRadius: 12,
                }}
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {EXAMPLES.map((ex) => (
                    <button
                      key={ex}
                      onClick={() => setDesc(ex)}
                      className="rounded-full border px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-brand-cyan"
                      style={{
                        borderColor: "oklch(1 0 0 / 0.10)",
                        background: "oklch(1 0 0 / 0.04)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "oklch(0.85 0.14 215 / 0.40)";
                        (e.currentTarget as HTMLButtonElement).style.background = "oklch(0.85 0.14 215 / 0.06)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "oklch(1 0 0 / 0.10)";
                        (e.currentTarget as HTMLButtonElement).style.background = "oklch(1 0 0 / 0.04)";
                      }}
                    >
                      {ex}
                    </button>
                  ))}
                </div>

                <Button
                  onClick={generate}
                  disabled={isPending || desc.trim().length < 8}
                  className="border-0 text-primary-foreground hover:opacity-90 disabled:opacity-40"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.60 0.22 250), oklch(0.55 0.26 290) 50%, oklch(0.65 0.22 320))",
                    boxShadow: isPending ? "none" : "0 4px 18px oklch(0.60 0.22 250 / 0.35)",
                  }}
                >
                  {isPending ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating…</>
                  ) : (
                    <><Wand2 className="mr-2 h-4 w-4" />Generate roadmap</>
                  )}
                </Button>
              </div>

              {error && (
                <p className="mt-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}
            </div>
          </div>

          {/* Roadmap result card */}
          {roadmap && (
            <div className="relative rounded-[20px] overflow-hidden">
              {/* distinct teal-leaning flare for result card */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                  background: `
                    radial-gradient(400px 250px at 50% -10%, oklch(0.70 0.18 200 / 0.12), transparent 65%),
                    radial-gradient(300px 200px at 100% 100%, oklch(0.55 0.22 270 / 0.10), transparent 60%)
                  `,
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 right-0 h-px z-0"
                style={{
                  background: "linear-gradient(90deg, transparent, oklch(0.70 0.18 200 / 0.55) 40%, oklch(1 0 0 / 0.20) 50%, transparent 80%)",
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
                  boxShadow: "0 1px 0 oklch(1 0 0 / 0.05) inset, 0 32px 80px -20px oklch(0 0 0 / 0.60)",
                }}
              >
                {/* Roadmap header */}
                <div
                  className="p-5"
                  style={{ borderBottom: "1px solid oklch(1 0 0 / 0.07)" }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl"
                        style={{
                          background: "linear-gradient(135deg, oklch(0.92 0.08 210), oklch(0.85 0.14 215))",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                        }}
                      >
                        {roadmap.topic}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">{roadmap.summary}</p>
                    </div>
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
                      {roadmap.estimatedDuration}
                    </Badge>
                  </div>
                </div>

                {/* ReactFlow */}
                <div className="h-[640px]" style={{ background: "oklch(0.05 0.012 250 / 0.40)" }}>
                  <RoadmapFlow nodes={roadmap.nodes} edges={roadmap.edges} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── History sidebar ── */}
        <aside className="space-y-3">
          <div
            className="relative rounded-[18px] overflow-hidden"
          >
            {/* violet-leaning flare — distinct from the main card */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                background: `
                  radial-gradient(220px 160px at 80% -10%, oklch(0.60 0.24 300 / 0.14), transparent 65%),
                  radial-gradient(180px 140px at 10% 105%, oklch(0.65 0.20 260 / 0.10), transparent 60%)
                `,
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute top-0 left-0 right-0 h-px z-0"
              style={{
                background: "linear-gradient(90deg, transparent, oklch(0.60 0.24 300 / 0.50) 35%, oklch(1 0 0 / 0.20) 55%, transparent 85%)",
              }}
            />

            <div
              className="relative z-10 p-4"
              style={{
                background: "oklch(0.09 0.020 260 / 0.55)",
                backdropFilter: "blur(20px) saturate(1.3)",
                WebkitBackdropFilter: "blur(20px) saturate(1.3)",
                border: "1px solid oklch(0.60 0.24 300 / 0.15)",
                borderRadius: 18,
                boxShadow: "0 1px 0 oklch(1 0 0 / 0.06) inset, 0 20px 50px -15px oklch(0 0 0 / 0.50)",
              }}
            >
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: "oklch(0.70 0.14 290)" }}
              >
                <HistoryIcon className="h-3.5 w-3.5" style={{ color: "oklch(0.70 0.14 290)" }} />
                Recently generated
              </h3>

              {recent.length === 0 ? (
                <div className="rounded-xl px-3 py-6 text-center text-xs text-muted-foreground"
                  style={{ background: "oklch(1 0 0 / 0.03)", border: "1px dashed oklch(1 0 0 / 0.08)" }}
                >
                  Your generated roadmaps will appear here.
                </div>
              ) : (
                <div className="space-y-2">
                  {recent.map((r) => (
                    <Link
                      key={r.id}
                      href="/history"
                      className="group flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 transition-colors"
                      style={{
                        background: "oklch(1 0 0 / 0.04)",
                        border: "1px solid oklch(1 0 0 / 0.08)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.borderColor = "oklch(0.60 0.24 300 / 0.35)";
                        (e.currentTarget as HTMLAnchorElement).style.background = "oklch(0.60 0.24 300 / 0.06)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.borderColor = "oklch(1 0 0 / 0.08)";
                        (e.currentTarget as HTMLAnchorElement).style.background = "oklch(1 0 0 / 0.04)";
                      }}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-foreground">{r.topic}</div>
                        <div className="mt-0.5 text-[11px] text-muted-foreground">
                          {new Date(r.created_at).toLocaleString()}
                        </div>
                      </div>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-0 group-hover:opacity-60 transition-opacity"
                        style={{ color: "oklch(0.70 0.14 290)" }}
                      />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}