"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { DocRow } from "@/constants/doc-types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Sparkles, RotateCw, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "How do I start?",
  "What should I learn first?",
  "Show me a 30-day plan",
];

export function DocChat({ doc }: { doc: DocRow }) {
  const [input, setInput] = useState("");
  const taRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        prepareSendMessagesRequest: async ({ messages, body }) => ({
          body: {
            messages,
            docContext: {
              title: doc.title,
              subtitle: doc.subtitle,
              content: doc.content,
            },
            ...(body ?? {}),
          },
          headers: { "Content-Type": "application/json" },
        }),
      }),
    [doc.title, doc.subtitle, doc.content]
  );

  const { messages, sendMessage, status, error, regenerate } = useChat({
    id: `doc-${doc.slug}`,
    transport,
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => { taRef.current?.focus(); }, []);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, status]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    sendMessage({ text });
    setTimeout(() => taRef.current?.focus(), 0);
  };

  return (
    <div
      className={cn(
        // size & layout
        "relative flex flex-col overflow-hidden",
        "h-[680px] max-h-[80vh] w-full",
        "rounded-[20px]",
        // glassmorphism base
        "bg-[oklch(0.10_0.018_250/0.45)]",
        "backdrop-blur-[24px] [backdrop-filter:blur(24px)_saturate(1.4)]",
        // outer border + shadow
        "border border-white/10",
        "shadow-[0_1px_0_rgba(255,255,255,0.07)_inset,0_32px_80px_-20px_rgba(0,0,0,0.65),0_0_0_0.5px_rgba(0,0,0,0.3)]"
      )}
    >
      {/* ── Inner flare layer ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[20px] z-0"
        style={{
          background: `
            radial-gradient(280px 180px at 20% -10%, oklch(0.85 0.14 215 / 0.12), transparent 70%),
            radial-gradient(200px 160px at 85% 102%, oklch(0.60 0.24 300 / 0.10), transparent 65%)
          `,
        }}
      />

      {/* ── Top-edge gloss line ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 right-0 h-px rounded-t-[20px] z-0"
        style={{
          background: `linear-gradient(90deg,
            transparent 0%,
            oklch(0.85 0.14 215 / 0.45) 25%,
            oklch(1 0 0 / 0.30) 50%,
            oklch(0.60 0.24 300 / 0.35) 75%,
            transparent 100%
          )`,
        }}
      />

      {/* ── All content above flares ── */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <header className="flex shrink-0 items-center gap-3 border-b border-white/[0.07] px-4 py-3 bg-white/[0.02]">
          <div
            className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-gradient-brand"
            style={{ boxShadow: "0 0 12px oklch(0.65 0.20 260 / 0.35)" }}
          >
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-foreground">AI Tutor</div>
            <div className="truncate text-xs text-muted-foreground">
              Ask anything about {doc.title}
            </div>
          </div>
          {messages.some((m) => m.role === "assistant") && !busy && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => regenerate()}
              title="Regenerate last response"
              className="shrink-0 h-7 w-7 text-muted-foreground hover:text-foreground"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </Button>
          )}
        </header>

        {/* Messages */}
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 space-y-4 min-h-0"
        >
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div
                className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-cyan/10 ring-1 ring-brand-cyan/20"
                style={{ boxShadow: "0 0 20px oklch(0.85 0.14 215 / 0.15)" }}
              >
                <Sparkles className="h-5 w-5 text-brand-cyan" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">Your AI tutor is ready</p>
                <p className="text-xs text-muted-foreground">
                  Ask anything about{" "}
                  <span className="text-brand-cyan">{doc.title}</span>
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setInput(p);
                      setTimeout(() => taRef.current?.focus(), 0);
                    }}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-muted-foreground hover:border-brand-cyan/40 hover:text-brand-cyan hover:bg-brand-cyan/[0.06] transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <Bubble key={m.id} message={m} />
          ))}

          {status === "submitted" && <Typing />}

          {error && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error.message ?? "Something went wrong. Please try again."}
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={submit}
          className="shrink-0 flex items-end gap-2 border-t border-white/[0.07] p-3 bg-white/[0.02]"
        >
          <Textarea
            ref={taRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder="Ask anything…"
            rows={1}
            className="min-h-[38px] max-h-[120px] flex-1 resize-none bg-white/[0.06] border-white/10 focus:border-brand-cyan/40 rounded-xl text-sm transition-colors"
          />
          <Button
            type="submit"
            disabled={busy || !input.trim()}
            size="icon"
            className="h-[38px] w-[38px] shrink-0 rounded-[11px] bg-gradient-brand text-primary-foreground border-0 hover:opacity-90 disabled:opacity-40"
            style={{ boxShadow: "0 4px 14px oklch(0.65 0.20 260 / 0.30)" }}
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}

function Bubble({ message }: { message: UIMessage }) {
  const text = message.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("");
  const isUser = message.role === "user";

  return (
    <div className={cn("flex w-full", isUser ? "justify-end" : "justify-start items-end")}>
      {!isUser && (
        <div className="mr-2 mb-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-cyan/[0.14] ring-1 ring-brand-cyan/25">
          <Sparkles className="h-3 w-3 text-brand-cyan" />
        </div>
      )}
      <div
        className={cn(
          "min-w-0 max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm",
          isUser
            ? "bg-gradient-brand text-primary-foreground rounded-br-sm"
            : cn(
                "text-foreground rounded-bl-sm",
                "bg-[oklch(0.13_0.022_250/0.75)]",
                "border border-white/[0.08]",
                "backdrop-blur-[8px]"
              )
        )}
        style={isUser ? { boxShadow: "0 4px 16px oklch(0.65 0.20 260 / 0.25)" } : undefined}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words leading-relaxed">{text}</p>
        ) : (
          <div className="prose prose-sm prose-invert max-w-none break-words
            prose-headings:font-display prose-headings:text-foreground prose-headings:mt-3 prose-headings:mb-1
            prose-p:my-1.5 prose-p:leading-relaxed
            prose-li:my-0.5 prose-ul:my-1.5 prose-ol:my-1.5
            prose-a:text-brand-cyan prose-a:no-underline hover:prose-a:underline
            prose-code:text-brand-cyan prose-code:bg-brand-cyan/10 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-xs
            prose-pre:bg-surface prose-pre:border prose-pre:border-border/60 prose-pre:text-xs
            prose-strong:text-foreground prose-strong:font-semibold">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {text || "…"}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex items-end gap-2">
      <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-cyan/[0.14] ring-1 ring-brand-cyan/25">
        <Sparkles className="h-3 w-3 text-brand-cyan" />
      </div>
      <div className="rounded-2xl rounded-bl-sm border border-white/[0.08] bg-[oklch(0.13_0.022_250/0.75)] backdrop-blur-[8px] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}