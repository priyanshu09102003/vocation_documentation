"use client";

import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, categoryLabel } from "@/constants/categories";
import { getAllDocs } from "@/constants/doc-store";
import type { DocRow } from "@/constants/doc-types";
import { Search, ArrowRight, Sparkles, BookOpen, Clock } from "lucide-react";
import { useState, useMemo } from "react";

export default function DocsHub() {
  const docs = useMemo(() => getAllDocs(), []);
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    if (!q.trim()) return docs;
    const term = q.toLowerCase();
    return docs.filter((d) => (d.title + " " + (d.subtitle ?? "") + " " + d.category).toLowerCase().includes(term));
  }, [docs, q]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-surface/50 p-8 md:p-12">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-violet/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-brand-cyan/10 blur-3xl" />
        <div className="absolute left-1/3 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-blue/25 blur-3xl" />
        <div className="relative max-w-2xl">
          <Badge variant="outline" className="border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan">
            <Sparkles className="mr-1.5 h-3 w-3" /> {docs.length} curated vocational courses
          </Badge>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] md:text-6xl">
            Learn the skills <span className="text-gradient-brand">that pay.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
            Complete documentation for the most income-generating vocational skills of 2026 — with an AI tutor inside every page, and a roadmap generator for anything not on the shelf.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[260px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses…" className="h-11 pl-9" />
            </div>
            <Link href="/generate" className="inline-flex h-11 items-center gap-2 rounded-md bg-gradient-cta px-5 text-sm font-medium text-primary-foreground hover:opacity-90">
              <Sparkles className="h-4 w-4" /> Generate custom roadmap
            </Link>
          </div>
        </div>
      </section>

      <Tabs defaultValue="all" className="mt-10">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-surface/60 p-1">
          <TabsTrigger value="all" className="data-[state=active]:bg-gradient-brand data-[state=active]:text-primary-foreground">All</TabsTrigger>
          {CATEGORIES.map((c) => (
            <TabsTrigger key={c.id} value={c.id} className="data-[state=active]:bg-gradient-brand data-[state=active]:text-primary-foreground">
              {c.short}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <DocGrid docs={filtered} />
        </TabsContent>
        {CATEGORIES.map((c) => (
          <TabsContent key={c.id} value={c.id} className="mt-6">
            <p className="mb-4 text-sm text-muted-foreground">{c.description}</p>
            <DocGrid docs={filtered.filter((d) => d.category === c.id)} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function DocGrid({ docs }: { docs: DocRow[] }) {
  if (docs.length === 0) {
    return (
      <Card className="card-surface p-10 text-center text-sm text-muted-foreground">
        No documentation matches your search. Try the <Link href="/generate" className="text-brand-cyan underline">roadmap generator</Link> instead.
      </Card>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {docs.map((d) => <DocCard key={d.id} doc={d} />)}
    </div>
  );
}

function DocCard({ doc }: { doc: DocRow }) {
  return (
    <Link
      href={`/docs/${doc.slug}`}
      className="group card-surface relative flex flex-col gap-3 overflow-hidden p-5 transition-all duration-300 hover:border-brand-cyan/40"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-blue/0 blur-2xl transition-all duration-300 group-hover:bg-brand-blue/40" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-brand-blue/0 blur-2xl transition-all duration-300 group-hover:bg-brand-blue/40" />
      <div className="flex items-start justify-between gap-3">
        <Badge variant="outline" className="border-border/60 text-[10px] uppercase tracking-widest text-muted-foreground">
          {categoryLabel(doc.category)}
        </Badge>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-brand-cyan" />
      </div>
      <h3 className="font-display text-xl leading-tight">{doc.title}</h3>
      <p className="line-clamp-2 text-sm text-muted-foreground">{doc.subtitle}</p>
      <div className="mt-auto flex items-center gap-4 pt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{doc.content.trainingTime}</span>
        <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" />{doc.content.roadmap.length} steps</span>
      </div>
    </Link>
  );
}