import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generateText } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

const RoadmapSchema = z.object({
  topic: z.string(),
  summary: z.string(),
  estimatedDuration: z.string(),
  nodes: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      summary: z.string(),
      durationHint: z.string().optional().default(""),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    })
  ).min(3),
  edges: z.array(z.object({ from: z.string(), to: z.string() })).default([]),
});

export type GeneratedRoadmap = z.infer<typeof RoadmapSchema>;

function extractJson(text: string): string {
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fence ? fence[1] : text;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("No JSON object in model output");
  return candidate.slice(start, end + 1);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { description } = z.object({ description: z.string().min(3).max(2000) }).parse(body);

    const apiKey = process.env.ROADMAP_GENERATOR_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Missing ROADMAP_GENERATOR_API_KEY" }, { status: 500 });

    const google = createGoogleGenerativeAI({ apiKey });

    const system = `You are a vocational learning roadmap designer. For any skill or goal the user gives you, produce a clear, sequential roadmap (6-10 steps) a beginner can follow to become job-ready. Each step must include a short description and 2-3 real, publicly accessible learning links (free preferred — YouTube, official docs, freeCodeCamp, Coursera free courses, MDN, Khan Academy, government skill portals, etc.). Reply with ONLY valid JSON, no markdown, no commentary.`;

    const prompt = `Skill / goal: "${description}"
Return JSON with EXACTLY this shape:
{
  "topic": "short title of the skill",
  "summary": "1-2 sentence overview",
  "estimatedDuration": "e.g. 3-6 months",
  "nodes": [
    {
      "id": "1",
      "title": "Step name",
      "summary": "What the learner does in this step",
      "durationHint": "e.g. 1 week",
      "links": [
        { "label": "Resource name", "url": "https://..." }
      ]
    }
  ],
  "edges": [
    { "from": "1", "to": "2" }
  ]
}
Use string ids "1","2","3"... and connect them linearly in edges (1->2, 2->3, ...). Output 6-10 nodes. Only JSON.`;

    const { text } = await generateText({
      model: google("gemini-2.5-flash"),
      system,
      prompt,
    });

    let parsed: unknown;
    try {
      parsed = JSON.parse(extractJson(text));
    } catch {
      return NextResponse.json({ error: "AI returned malformed JSON. Please try again." }, { status: 500 });
    }

    const roadmap = RoadmapSchema.parse(parsed);
    return NextResponse.json({ roadmap });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}