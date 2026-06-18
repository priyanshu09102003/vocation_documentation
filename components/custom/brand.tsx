import { Hammer } from "lucide-react";
import { cn } from "@/lib/utils";

export function SpectrumMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative grid place-items-center rounded-xl bg-gradient-brand text-primary-foreground",
        className,
      )}
    >
      <Hammer className="h-2/3 w-2/3" aria-hidden="true" />
    </div>
  );
}

export function SpectrumWordmark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <SpectrumMark className="h-7 w-7" />
      <span className="font-display text-base font-bold tracking-tight text-gradient-brand">Vocational Training</span>
    </div>
  );
}