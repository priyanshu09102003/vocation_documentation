import type { RoadmapNode, RoadmapEdge } from "./roadmap-types";

export type SavedRoadmap = {
  id: string;
  topic: string;
  summary?: string;
  description: string;
  estimatedDuration?: string;
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
  created_at: string;
};

const KEY = "spectrum.roadmaps.v1";

export function listRoadmaps(): SavedRoadmap[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as SavedRoadmap[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveRoadmap(r: Omit<SavedRoadmap, "id" | "created_at">): SavedRoadmap {
  const entry: SavedRoadmap = {
    ...r,
    id: crypto.randomUUID?.() ?? String(Date.now()),
    created_at: new Date().toISOString(),
  };
  const all = [entry, ...listRoadmaps()].slice(0, 100);
  window.localStorage.setItem(KEY, JSON.stringify(all));
  window.dispatchEvent(new Event("spectrum:roadmaps"));
  return entry;
}

export function deleteRoadmap(id: string) {
  const next = listRoadmaps().filter((r) => r.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("spectrum:roadmaps"));
}