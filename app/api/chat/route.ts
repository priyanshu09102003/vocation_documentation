import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import type { DocContent } from "@/constants/doc-types";

export const maxDuration = 30;

type ChatBody = {
  messages: UIMessage[];
  docContext?: {
    title: string;
    subtitle?: string | null;
    content: DocContent;
  } | null;
};

export async function POST(req: Request) {
  const body = (await req.json()) as ChatBody;
  const { messages, docContext: ctx } = body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response("messages required", { status: 400 });
  }

  const system = ctx
    ? `You are Spectrum, an AI tutor specializing in "${ctx.title}". ${ctx.subtitle ?? ""}.
You have deep, current knowledge of this vocational skill. Below is the full official documentation context for ${ctx.title}. Use it as the source of truth, but also answer related general questions a learner may ask.

DOCUMENTATION CONTEXT (JSON):
${JSON.stringify(ctx.content)}

Style:
- Clear, friendly, concrete.
- Use Markdown: headings, lists, code blocks, links.
- When mentioning resources, cite real names + URLs (use the resources in the documentation when possible).
- If asked about salary or jobs, cite the numbers in the documentation but acknowledge regional variance.
- Stay practical and action-oriented.`
    : `You are Spectrum, an AI tutor for vocational and income-generating skills. Answer with clear, practical guidance in Markdown.`;

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system,
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}