import { notFound } from "next/navigation";
import Link from "next/link";
import { getDocBySlug } from "@/constants/doc-store";
import { categoryLabel } from "@/constants/categories";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DocChat } from "@/components/custom/doc_chat";
import { ArrowLeft, Clock, GraduationCap, Wrench, Briefcase, IndianRupee, ExternalLink, MapPin, CheckCircle2 } from "lucide-react";

export default async function DocDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const c = doc.content;

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <Link href="/docs" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All documentation
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_400px]">
        <article className="min-w-0 space-y-8">
          <header>
            <Badge variant="outline" className="border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan">
              {categoryLabel(doc.category)}
            </Badge>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
              {doc.title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="text-gradient-brand">{doc.title.split(" ").slice(-1)[0]}</span>
            </h1>
            {doc.subtitle && <p className="mt-3 text-lg text-muted-foreground">{doc.subtitle}</p>}
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <Meta icon={Clock} label={c.trainingTime} />
              <Meta icon={GraduationCap} label={`${c.certifications.length} certifications`} />
              <Meta icon={Briefcase} label={`${c.jobRoles.length} job roles`} />
              <Meta icon={MapPin} label={`${c.roadmap.length}-step roadmap`} />
            </div>
          </header>

          <Section title="Overview"><p className="text-base leading-relaxed text-muted-foreground">{c.overview}</p></Section>

          <Section title="Core skills you'll learn">
            <div className="flex flex-wrap gap-2">
              {c.skillsRequired.map((s) => (
                <Badge key={s} variant="secondary" className="bg-secondary/60 text-sm font-normal">{s}</Badge>
              ))}
            </div>
          </Section>

          <Section title="Learning roadmap">
            <ol className="relative space-y-4 border-l border-border/60 pl-6">
              {c.roadmap.map((step, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[34px] top-1 grid h-7 w-7 place-items-center rounded-full bg-gradient-brand text-xs font-semibold text-primary-foreground">{i + 1}</span>
                  <h4 className="font-display text-lg">{step.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{step.detail}</p>
                </li>
              ))}
            </ol>
          </Section>

          <div className="grid gap-4 md:grid-cols-2">
            <SidebarCard title="Tools" icon={Wrench}>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {c.tools.map((t) => <li key={t} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />{t}</li>)}
              </ul>
            </SidebarCard>
            <SidebarCard title="Certifications" icon={GraduationCap}>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {c.certifications.map((t) => <li key={t} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />{t}</li>)}
              </ul>
            </SidebarCard>
          </div>

          <Section title="Salary expectations" icon={IndianRupee}>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <SalaryCard label="Entry" value={c.salary.entry} />
              <SalaryCard label="Mid" value={c.salary.mid} />
              <SalaryCard label="Senior" value={c.salary.senior} />
              <SalaryCard label="Global" value={c.salary.global} />
            </div>
          </Section>

          <Section title="Job roles & where to find them">
            <div className="flex flex-wrap gap-2">
              {c.jobRoles.map((r) => <Badge key={r} className="bg-brand-blue/15 text-brand-cyan hover:bg-brand-blue/20">{r}</Badge>)}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Hiring platforms:</span>
              {c.hiringPlatforms.map((p) => <Badge key={p} variant="outline" className="border-border/60 font-normal">{p}</Badge>)}
            </div>
          </Section>

          <Section title="Free learning resources">
            <div className="grid gap-2">
              {c.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer"
                   className="group flex items-center justify-between rounded-xl border border-border/60 bg-surface/40 px-4 py-3 text-sm transition-colors hover:border-brand-cyan/40 hover:bg-surface">
                  <span>{l.label}</span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-brand-cyan" />
                </a>
              ))}
            </div>
          </Section>
        </article>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <DocChat doc={doc} />
        </aside>
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, children }: { title: string; icon?: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
        {Icon && <Icon className="h-5 w-5 text-brand-cyan" />}
        {title}
      </h2>
      {children}
    </section>
  );
}
function Meta({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-surface/60 px-3 py-1 text-muted-foreground">
      <Icon className="h-3 w-3" />{label}
    </span>
  );
}
function SidebarCard({ title, icon: Icon, children }: { title: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <Card className="card-surface p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        <Icon className="h-4 w-4 text-brand-cyan" />{title}
      </h3>
      {children}
    </Card>
  );
}
function SalaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-surface/40 p-4">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-lg text-gradient-brand">{value}</div>
    </div>
  );
}